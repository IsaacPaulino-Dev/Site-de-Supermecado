const produtos = [{
    id: 1,
    nome: "Arroz",
    preco: 25.00
},
{
    id: 2,
    nome: "Feijão",
    preco: 10.00
},
{
    id:3,
    nome: "Leite", 
    preco: 6.50
},
{
    id:4,
    nome: "Café",
    preco: 18.00    
},
{
    id:5,
    nome: "Refrigerante",
    preco: 8.00
}
]

function acharProduto(id){
    for(let i = 0; i < produtos.length ; i++){
        if(id ===  produtos[i].id){
            return produtos[i]
        }
    }
}

let botao = document.querySelectorAll('button.adicionar')
for(pos = 0; pos < botao.length; pos++){
    botao[pos].addEventListener('click', adicionar)
}

let carrinho = [
    {id:1,quantidade: 0},
    {id:2,quantidade: 0},
    {id:3,quantidade: 0},
    {id:4,quantidade: 0},
    {id:5,quantidade: 0 }]




function renderizarCarrinho(){
let itensCarrinho = document.getElementById("itensCarrinho")
itensCarrinho.innerHTML = ""
for(let i = 0 ; i < carrinho.length ; i++){
    if(carrinho[i].quantidade > 0){
    let produto = acharProduto(carrinho[i].id) 
    
    //Criando a div item
    let item  = document.createElement('div')
    item.classList = 'item'
    itensCarrinho.appendChild(item)
    
    //Nome do produto
    let nomeProduto = document.createElement('span')
    nomeProduto.textContent = produto.nome
    item.appendChild(nomeProduto)

    //Criando a div acoes
    let acoes = document.createElement('div')
    acoes.classList = 'acoes'
    item.appendChild(acoes)

    //Criando os elementos dentro
    let btnmenos = document.createElement('button')
    btnmenos.textContent = '-'
    btnmenos.dataset.id = produto.id
    btnmenos.addEventListener('click', reduzir)

    let spanQnt = document.createElement('span')
    let qnt = carrinho[i].quantidade
    spanQnt.textContent = qnt

    let btnMais = document.createElement('button')
    btnMais.textContent = '+'
    btnMais.dataset.id = produto.id
    btnMais.addEventListener('click', adicionar)

    acoes.appendChild(btnmenos)
    acoes.appendChild(spanQnt)
    acoes.appendChild(btnMais)

    //Button de remover
    let btnRemover = document.createElement('button')
    btnRemover.className = 'remover'
    btnRemover.textContent = '🗑'
    btnRemover.dataset.id = produto.id
    btnRemover.addEventListener('click', remover)

    acoes.appendChild(btnRemover)

    }
}}



function verificarCupom(cupomINS, cupomTrue){
    if(cupomINS == cupomTrue){
        return true
    }
    else{
        return false
    }
}

let cupomTrue = 'Io9KJ'
let desconto = 0

//Function de verificar cupom
let btnCupom = document.getElementById('btnCupom')
btnCupom.addEventListener('click', cupom)
function cupom(){
    let cupom = document.getElementById("cupom")
    let cupomValue = cupom.value

    if(verificarCupom(cupomValue , cupomTrue)){
        desconto = 40
        document.getElementById('desconto').innerText = '40%'
    }else{
        desconto = 0
        window.alert('Cupom inválido!')
    }
    cupom.value = ''
    precoTotal()
}


function reduzir(evento){
    let id = Number(evento.target.dataset.id)
    qtd = []
    subtracao = 0
    for(let i = 0; i < carrinho.length; i++){
        if(id === carrinho[i].id){
            carrinho[i].quantidade--
        }
        qtd.push(carrinho[i].quantidade)
        subtracao -= qtd[i]
    }
    subtracao = String(subtracao)
    subtracao = subtracao.replace('-', '')
    subtracao = Number(subtracao)
    
    let qtdItens = document.getElementById('qtdItens')
    qtdItens.innerText = subtracao

    renderizarCarrinho()
    subpreco()
    precoTotal()
    
}


    
function adicionar(evento){
    let id = Number(evento.target.dataset.id)
    let produto = acharProduto(id)
    for(let pos = 0; pos < carrinho.length; pos++){  
        if(produto.id == carrinho[pos].id){
           carrinho[pos].quantidade++
        }
    }
    renderizarCarrinho()
    let qntPedido = []
    let somaQnt = 0
    for(let i = 0; i < carrinho.length; i++){
        qntPedido.push(carrinho[i].quantidade)
        somaQnt += qntPedido[i]
    }

    qtdItens.innerText = somaQnt
    subpreco()
    precoTotal()
    
}

function remover(evento){
    let id = Number(evento.target.dataset.id)
    let qtdItens = document.getElementById('qtdItens')
    

    conta = 0    
    for(let i = 0; i < carrinho.length; i++){
        if(id === carrinho[i].id){
            conta = carrinho[i].quantidade 
            carrinho[i].quantidade = carrinho[i].quantidade - carrinho[i].quantidade
        }
    }
    let resultado = Number(qtdItens.textContent) - conta
    qtdItens.innerText = resultado
    
    renderizarCarrinho()
    subpreco()
    precoTotal()
}

function subpreco(){

    let soma = 0
    let produto 
    for(let i = 0; i < carrinho.length; i++){
        if(carrinho[i].quantidade >= 1){
            produto = acharProduto(carrinho[i].id)
            soma += produto.preco * carrinho[i].quantidade
        }
    }
    let subtotal = document.getElementById('subtotal')
    let valorReal = soma.toLocaleString('pt-Br', {style: 'currency', currency: 'BRL' })
    subtotal.innerText = valorReal

    return soma
}

function precoTotal(){
let subtotal = subpreco()

    let total = subtotal - (subtotal * desconto / 100)
    let valorReal = total.toLocaleString('pt-Br', {style: 'currency', currency: 'BRL' })

document.getElementById('total').innerText = valorReal
}

let modal = document.getElementById('modal')

let finalizar = document.getElementById('finalizar')
finalizar.addEventListener('click', () => {
    let numeroPedido = document.getElementById("numeroPedido")
    let numero = Math.floor(Math.random() * 100000)
    numeroPedido.innerText = `Pedido #${numero}`


    modal.style.display = 'flex'
})

let fecharModal = document.getElementById('fecharModal')
fecharModal.addEventListener('click', () => {
    modal.style.display = 'none'
});