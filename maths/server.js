require('dotenv').config();
const express = require('express');
const cors = require('cors');
const ProofService = require('./services/proofService');


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Initialize proof service
const proofService = new ProofService();

// Routes
app.get('/', (req, res) => res.sendFile(__dirname + '/index.html'));
app.get('/results.html', (req, res) => res.sendFile(__dirname + '/results.html'));

app.post('/api/prove-theorem', async (req, res) => {
    try {
        const { theorem } = req.body;
        if (!theorem) {
            return res.status(400).json({ error: 'No theorem provided' });
        }

        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.trim() === '') {
            return res.status(500).json({ error: 'OpenAI API key is not configured on the server.' });
        }

        const result = await proofService.proveTheorem(theorem);

        if (result.success) {
            res.json(result); // Send the full result object as the frontend expects
        } else {
            res.status(500).json({ error: 'Failed to generate proof', details: result.error });
        }
    } catch (error) {
        console.error('Critical Server Error:', error);
        res.status(500).json({ error: 'An unexpected server error occurred.', details: error.message });
    }
});

const PORT = process.env.PORT || 3000;
const port = 3003;
app.listen(port, () => {
    console.log(`Multi-prover system running on port ${port}`);
});
