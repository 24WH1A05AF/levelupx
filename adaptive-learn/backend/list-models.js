const https = require("https");
require("dotenv").config();

const apiKey = process.env.GEMINI_API_KEY;
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

https.get(url, (res) => {
  let data = "";
  res.on("data", (chunk) => { data += chunk; });
  res.on("end", () => {
    try {
      const json = JSON.parse(data);
      console.log("\n✅ AVAILABLE MODELS:\n");
      json.models.forEach((model) => {
        console.log(`- ${model.name} (supported methods: ${model.supportedGenerationMethods.join(", ")})`);
      });
    } catch (e) {
      console.error("❌ ERROR:", e.message);
      console.log("Response:", data);
    }
  });
}).on("error", (err) => console.error("❌ Request error:", err.message));
