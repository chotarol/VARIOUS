const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('What is your favorite game? ', (favGame) => {
  console.log(`Your favorite game is: ${favGame}`);
  rl.close();
});