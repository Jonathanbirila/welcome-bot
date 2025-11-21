require("dotenv").config();
const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

client.on("ready", () => {
    console.log(`Bot aktif sebagai ${client.user.tag}`);
});

client.on("guildMemberAdd", async (member) => {

    const channel = member.guild.channels.cache.get("1441311138901131407");
    if (!channel) return;

    const embed = new EmbedBuilder()
        .setColor(0x5865F2)
        .setTitle("🎉 Selamat Datang!")
        .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
        .setDescription(`
Halo **${member.user.username}**, selamat datang di **${member.guild.name}**!  
Senang kamu bergabung 🤗  

Silahkan cek channel lain dan kenalan ya!
        `)
        .addFields(
            { name: "👤 Member ke-", value: `${member.guild.memberCount}`, inline: true },
            { name: "📅 Bergabung", value: `<t:${Math.floor(Date.now() / 1000)}:D>`, inline: true }
        )
        .setFooter({
            text: "Selamat bersenang-senang!",
            iconURL: member.guild.iconURL()
        })
        .setTimestamp();

    channel.send({ content: `Halo <@${member.id}>! 🎊`, embeds: [embed] });
});

client.login(process.env.TOKEN);
