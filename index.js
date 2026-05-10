require('dotenv').config();

const {
    Client,
    GatewayIntentBits,
    SlashCommandBuilder,
    Routes,
    REST
} = require('discord.js');

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

const commands = [
    new SlashCommandBuilder()
        .setName('absence')
        .setDescription('Submit an absence request')
        .addStringOption(option =>
            option.setName('from')
                .setDescription('Start date')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('to')
                .setDescription('End date')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('reason')
                .setDescription('Reason for absence')
                .setRequired(true))
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
    try {
        console.log('Registering slash commands...');

        await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            { body: commands }
        );

        console.log('Slash commands registered.');
    } catch (error) {
        console.error(error);
    }
})();

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === 'absence') {

        const from = interaction.options.getString('from');
        const to = interaction.options.getString('to');
        const reason = interaction.options.getString('reason');

        await interaction.reply({
            content:
`📅 Absence Request

👤 User: ${interaction.user}

📆 From: ${from}
📆 To: ${to}

📝 Reason:
${reason}`
        });
    }
});

client.login(process.env.TOKEN);