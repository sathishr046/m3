const { OpenAI } = require('openai');


class GPTProver {
    constructor() {
        this.openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY
        });
    }

    async prove(theorem) {
        try {
            const completion = await this.openai.chat.completions.create({
                model: "gpt-3.5-turbo",
                messages: [
                    {
                        role: "system",
                        content: "You are a world-class mathematical expert and theorem-proving assistant. Your goal is to provide a rigorous, detailed, and step-by-step proof for the given theorem. Explain the underlying principles and logical flow clearly. Structure your answer in a formal, academic style."
                    },
                    {
                        role: "user",
                        content: theorem
                    }
                ],
                temperature: 0.7,
                max_tokens: 2000
            });

            return {
                success: true,
                proof: completion.choices[0].message.content,
                method: 'GPT'
            };
        } catch (error) {
            console.error('GPT Prover Error:', error);
            return {
                success: false,
                error: error.message,
                method: 'GPT'
            };
        }
    }
}

module.exports = GPTProver;
