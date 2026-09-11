import { generateHumuraReply } from "../../src/services/humuraEngine";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Content-Type": "application/json",
};

export const handler = async (event: any) => {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: CORS_HEADERS,
      body: "",
    };
  }

  const path = event.path || "";

  // Health check
  if (path.endsWith("/health") || path.endsWith("/health/")) {
    return {
      statusCode: 200,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        status: "ok",
        app: "SAVED TO SERVE",
        platform: "Netlify Functions",
      }),
    };
  }

  // Humura AI chat route
  if (path.includes("humura/chat") || path.includes("chat")) {
    if (event.httpMethod !== "POST") {
      return {
        statusCode: 405,
        headers: CORS_HEADERS,
        body: JSON.stringify({ error: "Method not allowed. Use POST." }),
      };
    }

    try {
      const payload = JSON.parse(event.body || "{}");
      const { message, language = "en", history = [] } = payload;

      if (!message || typeof message !== "string" || !message.trim()) {
        return {
          statusCode: 400,
          headers: CORS_HEADERS,
          body: JSON.stringify({ error: "Message is required" }),
        };
      }

      const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
      const result = await generateHumuraReply(apiKey, message, language, history);

      return {
        statusCode: 200,
        headers: CORS_HEADERS,
        body: JSON.stringify(result),
      };
    } catch (err: any) {
      console.error("[Netlify API Chat Error]", err);
      return {
        statusCode: 500,
        headers: CORS_HEADERS,
        body: JSON.stringify({
          error: "Failed to generate reply",
          details: err?.message || String(err),
        }),
      };
    }
  }

  // Fallback for other API routes
  return {
    statusCode: 200,
    headers: CORS_HEADERS,
    body: JSON.stringify({
      status: "ok",
      endpoint: path,
      message: "Netlify serverless API endpoint active",
    }),
  };
};
