const readline = require('readline');
const rl = readline.createInterface(
    {
        input:process.stdin,
        output:process.stdout
    }
);

rl.question('Digite la cifra que desea calcular: ', (answer) =>{
    const number = Number(answer);
    let output = '';

    for (let i = 1; i <= number; i++){
        if (i % 3 === 0 && i % 5 === 0){
           output += 'FuzzBuzz '; 
        }
        else if (i % 3 ===0){
            output += 'Fuzz ';
        } 
        else if (i % 5 ===0){
            output += 'Buzz ';
        }
        else {
            output += i;
            output +=' ';
        }
        }
        console.log(output.trim());
    rl.close();
    });