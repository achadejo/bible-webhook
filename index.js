const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(bodyParser.json());

app.post('/webhook', async (req, res) => {
    try {
        const parameters = req.body.queryResult.parameters;
        const book = parameters.book;
        const chapter = parameters.chapter;
        const verse = parameters.verse;

        if (!book || !chapter || !verse) {
            return res.json({
                fulfillmentText: "Please provide book, chapter, and verse."
            });
        }

        const apiUrl = `https://bible-api.com/${book} ${chapter}:${verse}`;
        const response = await axios.get(apiUrl);
        const verseText = response.data.text;

        return res.json({
            fulfillmentText: `${book} ${chapter}:${verse} — ${verseText}`
        });

    } catch (error) {
        console.error(error);
        return res.json({
            fulfillmentText: "Sorry, I couldn't fetch the verse. Please check your input."
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Webhook server running on port ${PORT}`);
});
