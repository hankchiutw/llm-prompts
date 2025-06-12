#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { ChatOpenAI } from "@langchain/openai";
import { Command } from "commander";
import consola from "consola";
import { config } from "dotenv";
import { parse } from "yaml";

config();

interface UrlConfig {
	name: string;
	urls: string[];
}

interface YamlConfig extends Array<UrlConfig> {}

const JINA_API_KEY = process.env.JINA_API_KEY;

async function fetchByJina(url: string): Promise<string> {
	if (!JINA_API_KEY) {
		throw new Error("JINA_API_KEY is not set");
	}

	const jinaUrl = `https://r.jina.ai/${url}`;
	consola.info(`Fetching content from: ${jinaUrl}`);

	try {
		const response = await fetch(jinaUrl, {
			headers: {
				"X-Retain-Images": "none",
				"X-Return-Format": "markdown",
				Authorization: `Bearer ${JINA_API_KEY}`,
			},
		});
		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`);
		}

		const content = await response.text();
		consola.success(`Successfully fetched content from: ${url}`);
		return content;
	} catch (error) {
		consola.error(`Failed to fetch ${url}:`, error);
		throw error;
	}
}

function getSystemPrompt(): string {
	try {
		return readFileSync("conventions/llms-txt.md", "utf-8");
	} catch (error) {
		consola.error("Failed to read conventions/llms-txt.md:", error);
		throw error;
	}
}

async function processUrls(config: UrlConfig): Promise<string> {
	const llm = new ChatOpenAI({
		modelName: "gpt-4.1",
		temperature: 0,
	});

	const systemPrompt = getSystemPrompt();
	const llmsTxtResults: string[] = [];

	consola.start(`Processing ${config.name} with ${config.urls.length} URLs`);

	for (const [idx, url] of config.urls.entries()) {
		try {
			const content = await fetchByJina(url);

			consola.info(`Converting content from ${url} to llms-txt format...`);
			const messages = [
				new SystemMessage(systemPrompt),
				new HumanMessage(
					`Please convert the following web content into llms-txt format:\n\n${content}`,
				),
			];

			const response = await llm.invoke(messages);
			llmsTxtResults.push(response.content as string);
			consola.success(`Completed llms-txt for ${url}`);
		} catch (error) {
			consola.warn(`Skipping ${url} due to error:`, error);
		}
	}

	if (llmsTxtResults.length === 0) {
		throw new Error("No content was successfully processed from any URL");
	}

	consola.info("Converting content to llms-txt format...");
	const combined = llmsTxtResults.join("\n\n---\n\n");

	return combined;
}

async function main() {
	const program = new Command();

	program
		.name("web-to-llms-txt")
		.description("Crawl webpages and generate llms-txt files")
		.requiredOption("-i, --input <file>", "Input YAML file path")
		.option("-o, --output <dir>", "Output directory", "./output")
		.parse();

	const options = program.opts();

	try {
		consola.info("Reading configuration file...");
		const yamlContent = readFileSync(options.input, "utf-8");
		const configs: YamlConfig = parse(yamlContent);

		// Ensure output directory exists
		try {
			mkdirSync(options.output, { recursive: true });
		} catch (error) {
			// Directory might already exist, continue
		}

		for (const config of configs) {
			try {
				const llmsTxt = await processUrls(config);
				const outputPath = `${options.output}/llms-${config.name}.txt`;

				writeFileSync(outputPath, llmsTxt);
				consola.success(`Generated: ${outputPath}`);
			} catch (error) {
				consola.error(`Failed to process ${config.name}:`, error);
			}
		}

		consola.success("All processing completed!");
	} catch (error) {
		consola.error("Script failed:", error);
		process.exit(1);
	}
}

if (import.meta.url === `file://${process.argv[1]}`) {
	main().catch((error) => {
		consola.error("Unhandled error:", error);
		process.exit(1);
	});
}
