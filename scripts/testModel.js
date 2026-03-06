import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function testModel() {

  const response = await client.chat.completions.create({
    model: "ft:gpt-3.5-turbo-0125:personal::DFkqvuSM",
    messages: [
      { role: "user", content: "Where is Tiger Nest monastery?" }
    ]
  });

  console.log(response.choices[0].message.content);
}

testModel();