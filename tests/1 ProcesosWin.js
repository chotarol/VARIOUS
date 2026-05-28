const readline = require('readline');
const { exec } = require('child_process');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Ingresa un número entre 1 y 10: ', (input) => {
  const cantidad = parseInt(input);

  if (isNaN(cantidad) || cantidad < 1 || cantidad > 10) {
    console.log('Número inválido.');
    rl.close();
    return;
  }

  let count = 0;

  function abrirCMD() {
    if (count >= cantidad) {
      rl.close();
      return;
    }

    console.log(`Abriendo CMD #${count + 1}`);

    exec('start cmd /c "echo Hola && timeout /t 1"', (err) => {
      if (err) console.error(err);
    });

    count++;

    setTimeout(abrirCMD, 1500); // espera antes de abrir el siguiente
  }

  abrirCMD();
});