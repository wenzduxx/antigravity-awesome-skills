const fs = require('fs');
let code = fs.readFileSync('apps/web-app/src/pages/Home.tsx', 'utf8');
console.log(code.includes('filteredSkills.length === 0'));
console.log(code.includes('setSearch'));
console.log(code.includes('setCategoryFilter'));
