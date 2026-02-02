const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

// The URL we want to encode. 
// Ideally, this should be the public URL if deployed.
// Since it's local, we use the local network IP found in previous logs.
const url = 'http://192.168.100.6:8080';

const outputPath = path.join(__dirname, 'qrcode.png');

QRCode.toFile(outputPath, url, {
    color: {
        dark: '#800020',  // Deep burgundy
        light: '#FFB7C5'  // Soft pink background
    },
    width: 300
}, function (err) {
    if (err) throw err;
    console.log(`QR code generated for ${url}`);
    console.log(`Saved to ${outputPath}`);
});

// Also print to terminal
QRCode.toString(url, {type: 'terminal'}, function (err, url) {
    console.log(url);
});
