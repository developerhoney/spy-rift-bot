const http = require('http');

// Render ko active/alive rakhne ke liye HTTP server
http.createServer((req, res) => {
  res.write("SPY RIFT BOT IS ALIVE!");
  res.end();
}).listen(process.env.PORT || 3000);

require('dotenv').config();
const { Client, GatewayIntentBits, AttachmentBuilder, EmbedBuilder } = require('discord.js');
const path = require('path');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

client.once('ready', () => {
  console.log(`🚀 SPY RIFT BOT IS ONLINE! Logged in as: ${client.user.tag}`);
});

// Exact Channel Name Welcome System
client.on('guildMemberAdd', async (member) => {
  console.log(`New member joined: ${member.user.tag}`);

  // Server ke exact channel name ya 'welcome' include hone wale channel ko dhundhega
  const welcomeChannel = member.guild.channels.cache.find(
    (ch) => ch.isTextBased() && (ch.name.includes('★彡👋ᴡᴇʟᴄᴏᴍᴇ彡★') || ch.name.toLowerCase().includes('welcome'))
  );

  if (!welcomeChannel) {
    console.log('Welcome channel not found!');
    return;
  }

  try {
    const bannerFile = new AttachmentBuilder(path.join(__dirname, 'welcome.png'), { name: 'welcome.png' });

    const welcomeEmbed = new EmbedBuilder()
      .setColor('#A855F7')
      .setTitle('WELCOME TO SPY RIFT GAMING! 🎉')
      .setDescription(`Hey ${member}, welcome to the server! Make sure to check the rules and enjoy your stay. ✨`)
      .setImage('attachment://welcome.png')
      .setFooter({ text: `Member #${member.guild.memberCount}` })
      .setTimestamp();

    await welcomeChannel.send({
      content: `Welcome ${member}! 💜`,
      embeds: [welcomeEmbed],
      files: [bannerFile]
    });
    console.log('Welcome message sent successfully!');
  } catch (error) {
    console.error('Error sending welcome message:', error);
  }
});

client.on('messageCreate', (message) => {
  if (message.author.bot) return;

  const content = message.content.toLowerCase();

  if (content === '!ping') {
    message.reply('🏓 Pong! Custom SPY RIFT Bot is fully operational.');
  }

  if (content === '!youtube') {
    message.reply('🎥 Subscribe to SPY RIFT GAMING: https://youtube.com');
  }
});

client.login(process.env.DISCORD_TOKEN);
