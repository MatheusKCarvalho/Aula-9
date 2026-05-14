/*
Map(Mapear item por item no array)
    - Criar um novo array com a mesma quantidade de itens do array original
    - O novo array vc pode alterar o que quiser em relação ao array original
    - Vc tem acesso a 3 dados:
        - Item por item do array
        - Posição atual do array
        - Array completo

Reduce(Reduzir o Array a um único valor)
    - Reduz um array inteiro a um UNICO valor
    - Vc tem acesso a 4 dados
    - Acumulador
    - Valor atual
    - Posição atual
    - Array Completo

    Filter(Filtrar o array)
    -Cria um novo array filtrando os valores desejados do array original
    -Vc tem acesso a 3 dados: 
        -Item por item
        -Posição atual do array
        -Array completo

*/

// o map nesse caso ele pega o array, mapeou cada item, ai eu peguei item por item, e fiz x2)
let numeros = [1,2,3,4,5]

// const dobro = numeros.map( numero => numero * 2) // teste se vc quiser ver ele multiplicando (assim vc entende como funciona)
const dobro = numeros.map((numero, index, arraycompleto) => {
    return numero * 2
    /*
    console.log(numero)
    console.log(index) - teste um por um para ver, oque cada um faz, mas breviamente falando o numero é Item por item do array, index é Posição atual do array, e o 3 é Array completo
    console.log(arraycompleto)
    */
})

const number = [1,2,3,4,5]
const soma = number.reduce((acumulador, atual) => {
    const total = acumulador + atual

    return total
})

console.log (dobro)

// praticando e aprendendo com map, reduce e filter

const produtos = [
    { id:1, nome:"Iphone 11",preco: 1000.00, desconto: true, quantidade: 1,},
    { id:2, nome:"Iphone 12 Pro",preco: 1400.00, desconto: false, quantidade: 3,},
    { id:3, nome:"Iphone 13",preco: 2000.00, desconto: true, quantidade: 2,},
    { id:4, nome:"Iphone 14",preco: 2699.99, desconto: false, quantidade: 7,},
    { id:5, nome:"Iphone 15 Pro",preco: 3499.99, desconto: true, quantidade: 5,},
    { id:6, nome:"Iphone 16",preco: 4000, desconto: false, quantidade: 2,},
]


//map
const novosProdutos = produtos.map(produto => {

    const novoPreco = produto.desconto ? produto.preco * 0.9 : produto.preco
    // O ? é um ternario, ternario seria um if / else, so q no ternario isso ? é o if e o else é : 

    return{
       id: produto.id,
       nome: produto.nome,
       preco: novoPreco.toLocaleString('pt-br', {
            style: 'currency', currency: 'BRL' //deixando em real
        }),
       quantidade: produto.quantidade
    }
    })

    console.log(novosProdutos)

    //reduce
    const totalVendas = produtos.reduce((acumulador, produtos) => {

        return acumulador + (produtos.preco * produtos.quantidade)
    }, 0)

    console.log(totalVendas.toLocaleString("pt-br",{
        style: 'currency', currency: 'BRL'
    }))

    //filter
    const sempromocao = produtos.filter( produtos => !produtos.desconto)
    console.log(sempromocao)

    /*
    basicamente nesse codigo o nosso array vai continuar intocado, com os mesmos valores, porem por conta da varivavel novosProdutos, o map vai pega os produtos (q seria item por item)
    e criei uma nova variavel dentro do map para o novo preço, que seria pega o desconto e ve se ele é verdadeiro, se ele for, aplica o desconto de 10%, se nao for continua o preço normal
    ai vai retonar pra gente as informações id,nome, o novo preço e a quantidade, porem o novo preço ele ta usando toLocaleString, pq isso permite a gente fazer algumas formatações, vc diz pra ele o 
    idioma que vc está precisando usa, logo apos isso eu colocei o estilo, que seria estilo currency que é estilo de moeda, ai dps eu falo que o estilo de moeda é o real, e depois coloquei um console log 
    para ver oque eu mudei no array (no caso apliquei o desconto e formatei pra estilo de moeda, no caso o real.) 
    o reduce nesse caso ele pega a quantidade dos produtos e valores, e soma tudo, e me da essa informação em um numero so, que seria quanto eu faturaria se eu vendesse tudo 
    o filter basicamente filtra e me da apenas os itens que nao tem desconto, pq eu coloquei o ! que seria pra inverter, ao inves de me dar oq tem desconto ele me da oque nao tem desconto
    */