import { Command } from "commander";
import { registerWebToLlmsTxtCommand } from "./commands/web-to-llms-txt";

const program = new Command();
program.name("llms-txt").description("CLI for generating llms-txt files");

registerWebToLlmsTxtCommand(program);

program.parse(process.argv);
