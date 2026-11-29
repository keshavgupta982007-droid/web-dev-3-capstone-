import { google } from "@ai-sdk/google";
import { generateText } from "ai";

export const generateAIResponse = async ({
  systemContext,
  messages,
}) => {
  const generateWithModel = (modelId) => generateText({
    model: google(modelId),
    system: systemContext,
    messages,
    maxRetries: 1,
  });

  try {
    const result = await generateWithModel("gemini-flash-latest");
    return result.text;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (!/high demand|overload|temporarily unavailable|503/i.test(message)) {
      throw error;
    }

    console.warn("Gemini Flash is overloaded; retrying with Gemini Flash-Lite.");
    const fallbackResult = await generateWithModel("gemini-3.5-flash-lite");
    return fallbackResult.text;
  }
};