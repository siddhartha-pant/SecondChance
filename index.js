
const natural = require("natural");
const app = require("./app");

const PORT = process.env.PORT || 5000;

// Natural NLP tokenizer
const tokenizer = new natural.WordTokenizer();

console.log("Natural NLP package loaded successfully");

// Start server
app.listen(PORT, () => {
    console.log(`SecondChance server running on port ${PORT}`);
});

module.exports = { tokenizer };
