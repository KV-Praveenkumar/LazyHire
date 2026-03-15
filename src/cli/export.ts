import { loadSession } from "../storage/sessionStore.js";
import {
  exportToJson,
  exportToPdf,
  exportToText,
} from "../export/exporters.js";

interface ExportOptions {
  format: string;
  out: string;
}

export async function handleExport(
  id: string,
  options: ExportOptions
): Promise<void> {
  const session = await loadSession(id);
  if (!session) {
    console.error(`Session not found: ${id}`);
    process.exitCode = 1;
    return;
  }

  const format = options.format.toLowerCase();
  const outPath = options.out;

  switch (format) {
    case "json":
      await exportToJson(session, outPath);
      console.log(`Exported JSON to ${outPath}`);
      break;
    case "txt":
      await exportToText(session, outPath);
      console.log(`Exported text to ${outPath}`);
      break;
    case "pdf":
      await exportToPdf(session, outPath);
      console.log(`Exported PDF (plain text) to ${outPath}`);
      break;
    default:
      console.error(`Unknown format: ${format}. Use pdf, txt, or json.`);
      process.exitCode = 1;
  }
}

