import OpenAI from "openai"
import fs from "fs"
import dotenv from "dotenv"
import { evalConfig } from "../evals/evalConfig.js"

dotenv.config()

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

async function runEval() {

  const data = fs.readFileSync("./data/eval.jsonl","utf-8")
  const questions = data.trim().split("\n").map(JSON.parse)

  let results = []

  for (const q of questions){

    const response = await client.chat.completions.create({
      model: evalConfig.model,
      temperature: evalConfig.temperature,
      messages:[
        { role:"user", content:q.input }
      ]
    })

    const answer = response.choices[0].message.content

    results.push({
      question: q.input,
      modelAnswer: answer
    })

    console.log("Question:", q.input)
    console.log("Answer:", answer)
    console.log("--------")

  }

  fs.writeFileSync(
    "./results/evalResults.json",
    JSON.stringify(results,null,2)
  )

}

runEval()