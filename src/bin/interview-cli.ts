#!/usr/bin/env node

import { Command } from "commander";
import dotenv from "dotenv";

dotenv.config();

const program = new Command();

program
  .name("interview-cli")
  .description("CLI tool for generating and managing interview sessions")
  .version("0.1.0");

program
  .command("new")
  .description("Create a new interview from a resume PDF")
  .requiredOption("--resume <path>", "Path to resume PDF")
  .requiredOption("--role <role>", "Role the candidate is applying for")
  .option("--candidate <name>", "Candidate name")
  .option("--interviewer <name>", "Interviewer name")
  .option("--notes <text>", "Additional notes")
  .action(async (options) => {
    const { handleNew } = await import("../cli/new.js");
    await handleNew(options);
  });

program
  .command("list")
  .description("List saved interview sessions")
  .action(async () => {
    const { handleList } = await import("../cli/list.js");
    await handleList();
  });

program
  .command("show")
  .description("Show details of a specific session")
  .argument("<id>", "Session id")
  .action(async (id) => {
    const { handleShow } = await import("../cli/show.js");
    await handleShow(id);
  });

program
  .command("regenerate")
  .description("Regenerate a specific question in a session")
  .argument("<id>", "Session id")
  .requiredOption("--index <index>", "Question index (0-based)", (v) =>
    parseInt(v, 10)
  )
  .option("--prompt <text>", "Custom guidance for regeneration")
  .action(async (id, options) => {
    const { handleRegenerate } = await import("../cli/regenerate.js");
    await handleRegenerate(id, options);
  });

program
  .command("export")
  .description("Export a session to pdf, txt, or json")
  .argument("<id>", "Session id")
  .requiredOption("--format <format>", "pdf | txt | json")
  .requiredOption("--out <path>", "Output file path")
  .action(async (id, options) => {
    const { handleExport } = await import("../cli/export.js");
    await handleExport(id, options);
  });

program.parseAsync(process.argv);

