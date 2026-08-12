// 1.
// const filmes = ["Homem Aranha", "Harry Potter", "Miranha", "Toy Story"]

// console.log(filmes[0]) 

// const filmesModificado = filmes.map(function (filmeAtual, posicao){
//     return `O filme ${filmeAtual} está na posição ${posicao}` 
// })

// console.log(filmesModificado)

// 2.
// function somar(a, b){
//     return a + b
// }

// const somar2 = (a, b) => {
//     return a+b
// }

// const somar2 = (a, b) => a + b

// const somar2 = a => a

// const filmesModificado = filmes.map((filmesAtual, posicao) => `O filme ${filmesAtual} está na posição ${posicao}`)

// const modificarlFilmes = (listaFilmes) => listaFilmes.map(filmeAtual => filmeAtual.toUpperCase())

// function modificarlFilmes2 (listaDeFilmes){
//     listaDeFilmes.map(function (filmeAtual))
// }

// console.log(preco[])

// const aplicarDesconto = preco.map(function(preco, 0.9){
//     return preco * 0.9
// })

// 3.
// const aplicarDesconto = (listaDePrecos) => listaDePrecos.map((precoAtual) => precoAtual * 0.9);

// console.log(aplicarDesconto())

// const preco = [29.9, 150, 45.5, 8, 320, 99.99]

// const aplicarDesconto = (listaDePrecos, desconto) => listaDePrecos.map(preco => preco * 0.9)

// console.log(aplicarDesconto(preco));


// 4.

// const precos = [100, 20, 300]
// const aplicarDesconto = (listaPrecos, desconto) => listaPrecos.map(precoAtual => precoAtual * desconto)

// Objetos

const filmes3 = 
[{
    titulo: 'Miranha',
    anoLancamento: 2026,
    diretor: "Tom Holland",
    atores: ["Zendaya, Tom Holland"]
},
{ titulo: "Avengers: Doomsday",
    titulo: 'Avengers',
    anoLancamento: 2026,
    diretor: "irmões russo",
    atores: ["Chris Evan, Homem de Ferro"]
}
]

const criarCard = listaFilmes => listaFilmes.map(filmeAtual => {
    return `<div>
        <h1> ${filmeAtual.titulo}</h1>
        <h3> ${filmeAtual.anoLancamento}</h3 >
        ${filmeAtual.atores.map()}
    </div > 
    `
})