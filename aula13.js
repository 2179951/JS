


const anton = {
    nome: 'António',
    idade: 25,
    profissao: 'Desenvolvedor',
    hobbies: ['Programar', 'Viajar', 'Cozinhar']
};

const antonJson = JSON.stringify(anton);
console.log(antonJson);

const antonObj = JSON.parse(antonJson);
console.log(antonObj);

const fs = require('fs');
const path = require('path');
const caminho = path.join(__dirname, 'antonJSON.json');

fs.writeFileSync(caminho, antonJson);

const caminho2 = path.join(__dirname, 'produtos.json');
const produtosJson = fs.readFileSync(caminho2);
// console.log(produtosJson.toString());
const produtos = JSON.parse(produtosJson);
// console.log(produtos);

const produtosSemStock = produtos.filter((produto) => produto.stock === 0);
console.log(produtosSemStock);
