import OpenAI from "openai"
import dotenv from "dotenv"

dotenv.config()

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

async function createFineTune() {

  const job = await client.fineTuning.jobs.create({
    training_file: "file-3LYm2btgjnBmZbPWAJE4UC",
    model: "gpt-3.5-turbo"
  })

  console.log("Fine tune job:", job)
}

createFineTune()