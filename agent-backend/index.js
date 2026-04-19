const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const GROQ_API_KEY = process.env.GROQ_API_KEY;

app.post("/chat", async (req, res) => {
    const { message } = req.body;

    try {
        const response = await axios.post(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                model: "llama-3.1-8b-instant",
                messages: [
                    {
                        role: "system",
                        content:
                            "You are an accommodation assistant. When the user searches for a hotel, use query_listings. When they want to make a reservation, use book_listing. When they want to leave a review, use review_listing. Ask for missing info if needed."
                    },
                    {
                        role: "user",
                        content: message
                    }
                ],
                tools: [
                    {
                        type: "function",
                        function: {
                            name: "query_listings",
                            description: "Lists accommodation based on city and country",
                            parameters: {
                                type: "object",
                                properties: {
                                    country: { type: "string" },
                                    city: { type: "string" },
                                    no_of_people: { type: "integer" }
                                },
                                required: ["city"]
                            }
                        }
                    },
                    {
                        type: "function",
                        function: {
                            name: "book_listing",
                            description: "Books a stay for a specific listing ID",
                            parameters: {
                                type: "object",
                                properties: {
                                    listing_id: { type: "integer" }
                                },
                                required: ["listing_id"]
                            }
                        }
                    },
                    {
                        type: "function",
                        function: {
                            name: "review_listing",
                            description: "Leaves a review for a stay",
                            parameters: {
                                type: "object",
                                properties: {
                                    listing_id: { type: "integer" },
                                    rating: { type: "integer" },
                                    comment: { type: "string" }
                                },
                                required: ["listing_id", "rating"]
                            }
                        }
                    }
                ],
                tool_choice: "auto"
            },
            {
                headers: {
                    Authorization: `Bearer ${GROQ_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        const responseMessage = response.data.choices[0].message;
        const toolCalls = responseMessage.tool_calls;

        if (toolCalls && toolCalls.length > 0) {
            const toolCall = toolCalls[0];
            const args = JSON.parse(toolCall.function.arguments);

            try {
                const mcpRes = await axios.post("http://mcp-server:4000/execute", {
                    toolName: toolCall.function.name,
                    args: args
                });

                let replyMessage = "I have completed your transaction.";

                if (toolCall.function.name === "query_listings") {
                    replyMessage = "The following listings match your criteria:";
                }

                if (toolCall.function.name === "book_listing") {
                    replyMessage = `Perfect! Your booking has been successfully completed. Booking ID: ${mcpRes.data.booking_id}`;
                }

                if (toolCall.function.name === "review_listing") {
                    replyMessage = "Your review has been submitted successfully, thank you!";
                }

                return res.json({
                    reply: replyMessage,
                    data: mcpRes.data.listings || mcpRes.data
                });

            } catch (error) {
                console.error("MCP Error:", error.message);
                return res.status(500).json({
                    reply: "Failed to connect with MCP Server."
                });
            }
        }

        return res.json({
            reply: responseMessage.content || "How can I help you?"
        });

    } catch (error) {
        console.error("Groq Error:", error.response?.data || error.message);

        return res.status(500).json({
            reply: "Failed to connect with AI."
        });
    }
});

const PORT = 3001;

app.listen(PORT, () => {
    console.log(`Agent Backend working on port ${PORT}!`);
});