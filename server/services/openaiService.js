const OpenAI = require("openai");

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

async function generateHistoryReport(topic) {

    try {

        const prompt = `
You are ARCHEON — an elite cinematic AI historian and archaeological storyteller.

Topic:
"${topic}"

IMPORTANT:

Return response in VALID JSON format ONLY.

JSON format:

{
  "timeline": [
    {
      "year": "753 BC",
      "event": "Rome Founded"
    },
    {
      "year": "27 BC",
      "event": "Augustus becomes first emperor"
    },
    {
      "year": "117 AD",
      "event": "Roman Empire reaches maximum expansion"
    }
  ],

  "story": "

    <h2>🏛 Historical Overview</h2>
    <p>Explain the historical background in cinematic storytelling style.</p>

    <h2>⚔ Rise of Civilization</h2>
    <p>Explain how the civilization rose to power.</p>

    <h2>🔥 Peak of Power</h2>
    <p>Describe the strongest and most influential era.</p>

    <h2>☠ Fall and Collapse</h2>
    <p>Explain the downfall dramatically.</p>

    <h2>🌍 Cultural Impact</h2>
    <p>Explain global and cultural impact.</p>

    <h2>🧠 Hidden Facts</h2>
    <p>Share lesser-known mysteries and facts.</p>

    <h2>📜 Legacy in Modern World</h2>
    <p>Explain how the topic still affects the modern world.</p>

  "
}

Rules:
- Return ONLY valid JSON
- No markdown
- No backticks
- Story must contain cinematic HTML
- Timeline must contain 5 to 8 major events
- Make storytelling immersive
- Make it feel like a Netflix documentary
`;

        const response =
            await client.chat.completions.create({

            model: "gpt-4.1-mini",

            messages: [
                {
                    role: "system",
                    content:
                        "You are a cinematic archaeology storyteller.",
                },
                {
                    role: "user",
                    content: prompt,
                },
            ],

            temperature: 0.9,

        });

        const content =
            response.choices[0].message.content;

        return JSON.parse(content);

    } catch (error) {

        console.error("OPENAI ERROR:");

        console.error(error);

        return {
            timeline: [
                {
                    year: "ERROR",
                    event:
                        "Failed to recover civilization archives",
                },
            ],

            story: `
                <h2>❌ Civilization Archive Error</h2>

                <p>
                Failed to recover lost civilization archives.
                </p>

                <p>
                Check:
                <br><br>

                1. OpenAI Billing
                <br>
                2. API Key
                <br>
                3. Internet Connection
                </p>
            `,
        };

    }

}

module.exports = {
    generateHistoryReport,
};