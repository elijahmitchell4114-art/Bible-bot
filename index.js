require("dotenv").config();
console.log("🚀 Bot file started");

const { Client, GatewayIntentBits } = require("discord.js");
const cron = require("node-cron");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const VERSE_CHANNEL_ID = "1455463075590180997";

const verses = [
  "John 3:16 — For God so loved the world...",
  "Psalm 23:1 — The Lord is my shepherd; I shall not want.",
  "Philippians 4:13 — I can do all things through Christ.",
  "Proverbs 3:5 — Trust in the Lord with all your heart.",
  "Romans 8:28 — All things work together for good."
];

// ✅ COMMAND HANDLER
client.on("messageCreate", (message) => {
  if (message.author.bot) return;

  if (message.content === "!verse") {
    const verse = verses[Math.floor(Math.random() * verses.length)];
    message.channel.send(`📖 **Verse of the Day**\n\n${verse}`);
  }
});

// ⏰ Daily verse at 9 AM
cron.schedule("0 9 * * *", async () => {
  const channel = await client.channels.fetch(VERSE_CHANNEL_ID);
  if (!channel) return;

  const verse = verses[Math.floor(Math.random() * verses.length)];
  channel.send(`📖 **Verse of the Day**\n\n${verse}`);
});

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.login(process.env.DISCORD_TOKEN);
