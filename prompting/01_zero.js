import "dotenv/config";
import { OpenAI } from "openai";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
})

async function main() {
    try {
        const result = await client.chat.completions.create({
            model: "gpt-6.2-sol",
            messages: [{ role: 'user', content: 'u are a expert tell me what is 2 + 2 ' }]
        })
        console.log('Answer from openAI', result.choices[0].message.content);
    }
    catch (error) {
        console.error("Error:", error.message);
    }
}

main()