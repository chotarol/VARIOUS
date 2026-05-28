const fs = require('fs');

fs.writeFileSync('force.txt', 'May the force be with you');
const text = fs.readFileSync('force.txt', 'utf8');

const fellowship = { key1: 'item1', key2: 'item2' };

console.log("May the force by with you");

const fellowshipNew = {
  Wizard: 'Gandalf',
  Hobbit: 'Frodo',
  Elf: 'Legolas'
};

fellowshipNew.Dwarf = 'Gimli';
console.log(fellowshipNew['Dwarf']);
fellowshipNew.Dwarf = 'Bilbo';
console.log(fellowshipNew['Dwarf']);
delete fellowshipNew.Dwarf;

console.log(fellowship);
console.log(fellowshipNew);
console.log(fellowshipNew["Hobbit"]);