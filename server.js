//import express from "express";
//import fetch from "node-fetch";
//import dotenv from "dotenv";

const express = require("express");
const fetch = require("node-fetch");
const dotenv = require("dotenv");
const cors = require("cors");


dotenv.config();

const app = express();
app.use(express.json());

const port = 3000;

// Root test route
app.get("/", (req, res) => {
  res.send("Bag Customizer AI Server is running ✅");
});

// AI mockup generator route
app.post("/api/generate-mockup", async (req, res) => {
  const { bagType, logo, phone, address, slogan } = req.body;

  try {
    // Create AI prompt
    const prompt = `
      A high-quality realistic product mockup of a ${bagType}.
      The bag should have the logo "${logo}" printed on it.
      Add the following text details on the bag:
      - Phone: ${phone}
      - Address: ${address}
      - Slogan: "${slogan}"
    `;

    // OpenAI Images API
    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: prompt,
        n: 1,
        size: "512x512"
      })
    });

    const data = await response.json();

    if (data.error) {
      return res.status(500).json({ error: data.error });
    }

    res.json({
      message: "Mockup generated successfully!",
      imageUrl: data.data[0].url
    });

  } catch (error) {
    console.error("Error generating mockup:", error);
    res.status(500).json({ error: "Failed to generate mockup" });
  }
});

// Start server
app.listen(port, () => {
  console.log(`AI Bag Customizer server running at http://localhost:${port}`);
});




