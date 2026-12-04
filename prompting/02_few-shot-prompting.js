import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import { OpenAI } from "openai";

dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)) });

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
})

async function main() {
    try {
        const result = await client.chat.completions.create({
            model: "gpt-6.2-sol",
            messages: [{
                role: "user",
                content: `Answer with the number followed by its spelling in parentheses. donot add anything else in ans , take the samples from examples 

Example: What is 4 + 4? → 8 (eight)
Example: What is 5 + 4? → 9 (nine)

What is 2 + 2?`
            }]
        })
        console.log('Answer from openAI', result.choices[0].message.content);
    }
    catch (error) {
        console.error("Error:", error.message);
    }
}

main()