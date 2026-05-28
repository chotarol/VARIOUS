const fs = require('fs');

const contenido = fs.readFileSync('C:/Users/User/Documents/POWERSHELL/archivotest.txt', 'utf-8');

const cantidadCaracteres = contenido.length;

console.log(`El archivo tiene ${cantidadCaracteres} caracteres`);