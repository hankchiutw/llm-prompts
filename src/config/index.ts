import { config } from 'dotenv';
config();

export const JINA_API_KEY = process.env.JINA_API_KEY;
export const DEFAULT_OUTPUT_DIR = './llms-txt';
