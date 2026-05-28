const fs = require('fs');
const { exec } = require('child_process');

fs.writeFileSync(
    'C:/Users/User/Documents/POWERSHELL/archivotest.txt','Archivo de prueba !'
    );
    exec('start C:/Users/User/Documents/POWERSHELL/archivotest.txt');
