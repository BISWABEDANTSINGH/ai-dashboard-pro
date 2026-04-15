const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const processQuery = async (req, res) => {
    try {
        const { query, columns, sampleData } = req.body;

        if (!query || !columns) {
            return res.status(400).json({ error: 'Query and columns are required' });
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        const prompt = `
            You are an enterprise data analysis AI.
            Available columns: ${columns.join(', ')}
            Sample data row: ${JSON.stringify(sampleData)}
            User query: "${query}"

            Analyze the intent and return ONLY a strict JSON object. Do not use markdown blocks or formatting.
            {
                "action": {
                    "type": "filter" | "sort" | "top" | "bottom" | "none",
                    "column": "string",
                    "value": "string or number",
                    "limit": 10
                },
                "insight": "A single, highly professional, analytical sentence summarizing the trend based on the query.",
                "suggestedChart": "bar" | "line" | "pie"
            }
        `;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text().replace(/```json/g, '').replace(/```/g, '').trim();
        
        const structuredData = JSON.parse(responseText);

        res.status(200).json(structuredData);
    } catch (error) {
        res.status(500).json({ error: 'AI processing failed' });
    }
};

module.exports = { processQuery };