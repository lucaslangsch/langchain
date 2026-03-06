import { configDotenv } from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { createAgent, tool } from "langchain";
import * as z from "zod";

configDotenv()

const getWeather = tool(
  (input) => `It's always sunny in ${input.city}!`,
  {
    name: "get_weather",
    description: "Get the weather for a given city",
    schema: z.object({
      city: z.string().describe("The city to get the weather for"),
    }),
  }
);

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  apiKey: process.env.GOOGLE_API_KEY,
});

const agent = createAgent({
  model: model,
  tools: [getWeather],
});

async function invoke() {
  return await agent.invoke({
    messages: [{ role: "user", content: "What's the weather in Tokyo?" }],
  })
}

export default invoke;
