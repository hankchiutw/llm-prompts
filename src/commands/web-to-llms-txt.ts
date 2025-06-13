import { Command } from "commander";
import { processUrls } from "../services/processUrls";
import { parse } from "yaml";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import consola from "consola";
import { YamlConfig } from "../types";
import { DEFAULT_OUTPUT_DIR } from "../config";

export function registerWebToLlmsTxtCommand(program: Command) {
  program
    .command("web-to-llms-txt")
    .description("Crawl webpages and generate llms-txt files")
    .requiredOption("-i, --input <file>", "Input YAML file path")
    .option("-o, --output <dir>", "Output directory", DEFAULT_OUTPUT_DIR)
    .action(async (options) => {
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
    });
}
