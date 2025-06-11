#!/usr/bin/env node
import { readFileSync } from "fs";
import { writeFileSync } from "fs";
import { mkdirSync } from "fs";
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

async function fetchUrlContent(url: string): Promise<string> {
	try {
		const jinaUrl = `https://r.jina.ai/${url}`;
		consola.info(`Fetching content from: ${jinaUrl}`);

		const response = await fetch(jinaUrl);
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
	let allContent = "";

	consola.start(`Processing ${config.name} with ${config.urls.length} URLs`);

	for (const url of config.urls) {
		try {
			const content = await fetchUrlContent(url);
			allContent += `\n\n--- Content from ${url} ---\n${content}`;
		} catch (error) {
			consola.warn(`Skipping ${url} due to error`);
			continue;
		}
	}

	if (!allContent.trim()) {
		throw new Error("No content was successfully fetched from any URL");
	}

	consola.info("Converting content to llms-txt format...");

	const messages = [
		new SystemMessage(systemPrompt),
		new HumanMessage(
			`Please convert the following web content into llms-txt format:\n\n${allContent}`,
		),
	];

	const response = await llm.invoke(messages);
	consola.success(`Completed processing for ${config.name}`);

	return response.content as string;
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
				const outputPath = `${options.output}/${config.name}.txt`;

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
