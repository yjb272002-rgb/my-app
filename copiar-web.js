// Copia index.html a la carpeta www/, que es la que Capacitor empaqueta en la app.
const fs = require('fs');
fs.mkdirSync('www', { recursive: true });
fs.copyFileSync('index.html', 'www/index.html');
console.log('Listo: www/index.html actualizado');
