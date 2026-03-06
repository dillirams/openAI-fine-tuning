import OpenAI from "openai"
import fs from "fs"
import dotenv from "dotenv"

dotenv.config()

console.log(process.env.OPENAI_API_KEY);
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

async function uploadDataset() {

  const file = await client.files.create({
    file: fs.createReadStream("./data/train.jsonl"),
    purpose: "fine-tune"
  })

  console.log("Uploaded file id:", file.id)
}

uploadDataset()