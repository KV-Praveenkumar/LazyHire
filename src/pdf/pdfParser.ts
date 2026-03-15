import fs from "node:fs/promises";
import path from "node:path";
import pdfParse from "pdf-parse";

export async function processPDF(filePath: string): Promise<string> {
  const absolutePath = path.resolve(filePath);
  const data = await fs.readFile(absolutePath);
  const result = await pdfParse(data);
  return result.text;
}

