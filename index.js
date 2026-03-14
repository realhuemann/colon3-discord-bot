// Require the discord.js module instead of import
require('dotenv').config();
const { Client, Events, GatewayIntentBits } = require("discord.js");

// Create a new client instance
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// When the client is ready
client.once(Events.ClientReady, async (readyClient) => {
  console.log(`Logged in as ${readyClient.user?.tag}`);
});

// When a message is created
client.on(Events.MessageCreate, async (message) => {
  console.log(`${message.author.tag} said ${message.content}`);
  console.log(`Channel ID ${message.channel.id}`);

  const channel1 = message.channel.id;
  const message1 = message.content;

  if (
    channel1 === "1473958885542072423" ||
    channel1 === "1473946161621504012"
  ) {
    const allowedMessages = [
      ":3", ">:3", ">:3c", ";3", ">;3", ">;3c", ":3c", ";3c", "Ɛ:",
    ];

    if (!allowedMessages.includes(message1)) {
      await message.delete();
    }
    else{
        console.log(":3")
    }
  }
});

// Login using your bot token from environment variables
client.login(process.env.DISCORD_BOT_TOKEN);
