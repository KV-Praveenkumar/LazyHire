import { createOpenAI } from "@ai-sdk/openai";

export interface LLMConfig {
  provider: "openai" | "azure" | "default";
  apiKey: string;
  baseURL?: string;
  model?: string;
}

function getLLMConfig(): LLMConfig {
  const provider =
    (process.env.LLM_PROVIDER as LLMConfig["provider"]) || "default";

  const apiKey =
    process.env.OPENAI_API_KEY ||
    process.env.AZURE_OPENAI_API_KEY ||
    "";

  const baseURL =
    process.env.LLM_BASE_URL ||
    (provider === "azure"
      ? "https://models.inference.ai.azure.com"
      : "https://api.openai.com/v1");

  const model = process.env.LLM_MODEL || "gpt-4o";

  return {
    provider,
    apiKey,
    baseURL,
    model,
  };
}

export async function createLLMClient() {
  const config = getLLMConfig();

  return {
    client: createOpenAI({
      baseURL: config.baseURL,
      apiKey: config.apiKey,
    }),
    model: config.model,
  };
}

