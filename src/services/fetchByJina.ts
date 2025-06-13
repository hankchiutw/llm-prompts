import consola from 'consola';
import { JINA_API_KEY } from '../config';

export async function fetchByJina(url: string): Promise<string> {
  if (!JINA_API_KEY) {
    throw new Error('JINA_API_KEY is not set');
  }

  const jinaUrl = `https://r.jina.ai/${url}`;
  consola.info(`Fetching content from: ${jinaUrl}`);

  try {
    const response = await fetch(jinaUrl, {
      headers: {
        'X-Retain-Images': 'none',
        'X-Return-Format': 'markdown',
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
