const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

(async () => {
  try {
    const models = await genAI.listModels();
    console.log("\n✅ AVAILABLE MODELS:\n");
    models.models.forEach((model) => {
      console.log(`- ${model.name}`);
    });
  } catch (err) {
    console.error("❌ ERROR:", err.message);
  }
})();
