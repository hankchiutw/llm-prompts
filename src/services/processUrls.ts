import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import consola from "consola";
import { getSystemPrompt } from "../utils/getSystemPrompt";
import { fetchByJina } from "./fetchByJina";
import { UrlConfig } from "../types";

export async function processUrls(config: UrlConfig): Promise<string> {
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
