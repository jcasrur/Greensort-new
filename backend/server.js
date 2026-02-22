require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(express.json());
app.use(cors());

// Initialize Supabase
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// 1. SIGNUP
app.post('/signup', async (req, res) => {
    const { email, password } = req.body;
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return res.status(400).json({ error: error.message });
    res.json({ message: "User registered!", user: data.user });
});

// 2. LOGIN
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return res.status(400).json({ error: "Invalid login" });
    if (!data.session) return res.status(400).json({ error: "Login failed. Check email/password." });

    res.json({ message: "Login successful", token: data.session.access_token, user: data.user });
});

// 3. GET TUTORIALS & POINTS (Designed for Google ML Kit)
// The phone will send a JSON request like: { "detectedItem": "Plastic Bottle" }
app.post('/get-scan-result', async (req, res) => {
    try {
        const { detectedItem } = req.body;

        if (!detectedItem) {
            return res.status(400).json({ error: 'No item detected' });
        }

        console.log("📱 Phone ML Kit detected:", detectedItem);

        const item = detectedItem.toLowerCase();
        
        // Setup defaults
        let category = "General Waste";
        let tip = "Dispose responsibly.";
        let points = 5;
        let dbTag = "general";

        // Map ML Kit result to GreenSort categories and Database Tags
        if (item.includes("bottle") || item.includes("plastic") || item.includes("pet")) {
            category = "Recyclable";
            tip = "Empty contents, remove cap, and crush.";
            points = 10;
            dbTag = "plastic_bottle";
        } else if (item.includes("can") || item.includes("metal") || item.includes("aluminum")) {
            category = "Barangay Collectible";
            tip = "Rinse and flatten to save space.";
            points = 15;
            dbTag = "metal_can";
        } else if (item.includes("paper") || item.includes("box") || item.includes("cardboard")) {
            category = "Recyclable";
            tip = "Keep dry and flatten.";
            points = 8;
            dbTag = "cardboard_box";
        } else if (item.includes("food") || item.includes("organic") || item.includes("fruit")) {
            category = "Biodegradable";
            tip = "Great for composting!";
            points = 5;
            dbTag = "organic";
        }

        // Fetch Upcycling Tutorials from Supabase based on the dbTag
        const { data: tutorialList, error } = await supabase
            .from('tutorials')
            .select('*')
            .eq('material_tag', dbTag);

        if (error) {
            console.error("Supabase Error:", error.message);
        }

        // Send Result back to Phone
        res.json({
            success: true,
            detected: detectedItem,
            category: category,
            recyclingTip: tip,
            points: points,
            suggestedTutorials: tutorialList || [] // Sends the list of videos
        });

    } catch (error) {
        console.error("Server Error:", error.message);
        res.status(500).json({ error: 'Server processing failed' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));