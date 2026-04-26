const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const mysql = require('mysql2');
const express = require('express');

const app = express();
app.get('/', (req, res) => res.send('Bot Ravina Laundry Aktif!'));
app.listen(3000);

const db = mysql.createConnection({
    host: 'localhost', // Nanti ganti ke host Aiven kalau sudah pindah cloud
    user: 'root',
    password: '',
    database: 'laundry_db'
});

const client = new Client({ authStrategy: new LocalAuth() });

client.on('qr', qr => qrcode.generate(qr, { small: true }));
client.on('ready', () => console.log('WhatsApp Bot Ready!'));

client.on('message', async msg => {
    if (msg.body.toLowerCase().includes('cek status')) {
        const nota = msg.body.split(' ').pop();
        db.query('SELECT * FROM transaksi WHERE nomor_antrian = ?', [nota], (err, res) => {
            if (res.length > 0) {
                msg.reply(`Halo ${res[0].nama_pelanggan}, status cucian #${nota} adalah: *${res[0].status}*`);
            } else {
                msg.reply('Nota tidak ditemukan, bro.');
            }
        });
    }
});

client.initialize();