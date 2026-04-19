const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());


const API_BASE_URL = "http://gateway:8080";
const MOCK_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MX0.mocksignature";

app.post('/execute', async (req, res) => {
    const { toolName, args } = req.body;
    console.log(`MCP Server: ${toolName} aracı tetiklendi...`);

    const apiHeaders = {
        'Authorization': `Bearer ${MOCK_TOKEN}`,
        'Content-Type': 'application/json'
    };

    try {
        if (toolName === 'query_listings') {
            const city = args.city || "";
            const country = args.country || "";
            const apiRes = await axios.get(`${API_BASE_URL}/listings?city=${city}&location=${city}&country=${country}`, { headers: apiHeaders });
            return res.json(apiRes.data);
        }
        else if (toolName === 'book_listing') {
            const payload = { listing_id: args.listing_id, guest_id: 1 };
            const apiRes = await axios.post(`${API_BASE_URL}/bookings`, payload, { headers: apiHeaders });
            return res.json(apiRes.data);
        }
        else if (toolName === 'review_listing') {
            const apiRes = await axios.post(`${API_BASE_URL}/reviews`, args, { headers: apiHeaders });
            return res.json(apiRes.data);
        }
        else if (toolName === 'review_listing') {
            const apiRes = await axios.post(`${API_BASE_URL}/reviews`, args, { headers: apiHeaders });
            return res.json(apiRes.data);
        }   
        else {
            return res.status(400).json({ error: "Bilinmeyen MCP aracı" });
        }
    } catch (error) {
        console.error("MCP Yönlendirme Hatası:", error.message);
        return res.status(500).json({ error: "Midterm API'ye ulaşılamadı" });
    }
});

const PORT = 4000;
app.listen(PORT, () => console.log(`MCP Server ${PORT} portunda çalışıyor ve araçları yönetiyor!`));