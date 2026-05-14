let legumes = ['batata', 'cenoura', 'beterraba']

let legumesMaisculas = legumes.map((legumes) => legumes.toUpperCase()   )
console.log(legumesMaisculas)


let legumesFiltrados = legumes.filter((legumes) => legumes.includes('a')   )
console.log(legumesFiltrados)

let legumesAlterados = legumes.filter((legumes) => legumes.startsWith('b')   )
console.log(legumesAlterados)

const numeros = [1, 2, 3, 4, 5]
const numerosDobro = numeros.map((numero) => numero * 2)
console.log(numerosDobro)

const objeto = {
    id: 1,
    nome: 'João',
    idade: 30,
    cidade: 'São Paulo',
    ativo: true    
}

console.log(objeto.nome)

objeto.ativo = false
console.log(objeto)

