import { HumanMessage, SystemMessage } from '@langchain/core/messages';
import { ChatOpenAI } from '@langchain/openai';
import consola from 'consola';
import type { UrlConfig } from '../types';
import { getSystemPrompt } from '../utils/getSystemPrompt';
import { fetchByJina } from './fetchByJina';

export async function processUrls(config: UrlConfig): Promise<string> {
  if (!config.urls) {
    throw new Error(`No URLs found in config name "${config.name}", skipping...`);
  }

  const llm = new ChatOpenAI({
    modelName: 'gpt-4.1',
    temperature: 0,
  });

  const systemPrompt = getSystemPrompt();
  const llmsTxtResults: string[] = [];

  consola.start(`Processing ${config.name} with ${config.urls.length} URLs`);

  for (const [idx, url] of config.urls.entries()) {
    try {
      consola.info(`Processing (${idx + 1}/${config.urls.length})...`);
      const content = await fetchByJina(url);

      consola.info(`Converting content from ${url} to llms-txt format...`);
      const messages = [
        new SystemMessage(systemPrompt),
        new HumanMessage(`Please convert the following web content into llms-txt format:\n\n${content}`),
      ];

      const response = await llm.invoke(messages);
      llmsTxtResults.push(response.content as string);
      consola.success(`Completed llms-txt for ${url}\n`);
    } catch (error) {
      consola.warn(`Skipping ${url} due to error:`, error);
    }
  }

  if (llmsTxtResults.length === 0) {
    throw new Error('No content was successfully processed from any URL');
  }

  consola.info('Converting content to llms-txt format...');
  const combined = llmsTxtResults.join('\n\n---\n\n');

  return combined;
}
