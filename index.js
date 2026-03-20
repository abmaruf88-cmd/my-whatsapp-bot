const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});

client.on('qr', (qr) => {
    // ይህ QR ኮድ በ Render Logs ውስጥ ይታያል
    qrcode.generate(qr, { small: true });
    console.log('QR Code generated. Please scan it in your Render logs.');
});

client.on('ready', () => {
    console.log('ቦቱ ዝግጁ ነው! አሁን መልእክት መቀበል ይችላል።');
});

client.on('message', message => {
    const msg = message.body.toLowerCase();
    if (msg === 'ሰላም') {
        message.reply('ሰላም! እንዴት ልረዳዎት እችላለሁ? የሶፋ ዋጋ ለማወቅ "ሶፋ" ብለው ይጻፉ።');
    } else if (msg === 'ሶፋ') {
        message.reply('የሶፋ ዋጋ ዝርዝር፦\n1. ባለ 3 ሰው ሶፋ - 20,000 ብር\n2. L-shape ሶፋ - 50,000 ብር');
    }
});

client.initialize();
