import console from 'node:console';
import { mkdir } from 'node:fs/promises';
import process from 'node:process';
import QRCode from 'qrcode';

const url = process.argv[2] ?? process.env.SITE_URL;

if (!url || !/^https?:\/\//.test(url)) {
  console.error(
    'Give the full site address, for example: npm run qr -- https://example.com'
  );
  process.exit(1);
}

const options = {
  errorCorrectionLevel: 'H',
  margin: 4,
  color: { dark: '#000000', light: '#ffffff' },
};

await mkdir('qr', { recursive: true });
await QRCode.toFile('qr/kendall-qr.svg', url, { ...options, type: 'svg' });
await QRCode.toFile('qr/kendall-qr.png', url, {
  ...options,
  type: 'png',
  width: 2000,
});

console.log(
  `QR code for ${url} written to qr/kendall-qr.svg and qr/kendall-qr.png`
);
