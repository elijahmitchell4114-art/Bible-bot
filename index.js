require("dotenv").config();
console.log("🚀 Bot file started");

const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");
const cron = require("node-cron");

// ⬇️ LOAD VERSES
const verses = require("./verses");

// 🧠 memory so verses don’t repeat
let unusedVerses = [...verses];

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// 🔁 CHANNEL ID
const VERSE_CHANNEL_ID = "1455463075590180997";

// 📖 GET RANDOM VERSE (NO REPEATS)
function getRandomVerse() {
  if (unusedVerses.length === 0) {
    unusedVerses = [...verses]; // reset once all used
  }

  const index = Math.floor(Math.random() * unusedVerses.length);
  return unusedVerses.splice(index, 1)[0];
}

// 🧾 !verse COMMAND
client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (message.content !== "!verse") return;

  const verse = getRandomVerse();

  const embed = new EmbedBuilder()
    .setTitle("📖 Verse of the Day")
    .setDescription(verse)
    .setColor(0xD4AF37) // gold
    .setFooter({ text: "Bible Bot" });

  message.channel.send({ embeds: [embed] });
});

// ⏰ DAILY VERSE (9 AM)
cron.schedule("0 9 * * *", async () => {
  try {
    const channel = await client.channels.fetch(VERSE_CHANNEL_ID);
    if (!channel) return;

    const verse = getRandomVerse();

    const embed = new EmbedBuilder()
      .setTitle("📖 Verse of the Day")
      .setDescription(verse)
      .setColor(0xD4AF37)
      .setFooter({ text: "Bible Bot" });

    channel.send({ embeds: [embed] });
  } catch (err) {
    console.error("Daily verse error:", err.message);
  }
});

// ✅ READY
client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

// 🔑 LOGIN
client.login(process.env.DISCORD_TOKEN);




