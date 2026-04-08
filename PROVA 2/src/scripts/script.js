// Receção Cliente - Manipulaçao Estática e Date
const saudacao = document.querySelector('#saudacao-cafetaria')
const tempo = new Date()
const horario = tempo.getHours()

if (horario>= 1 && horario<12){
    saudacao.textContent ="Bom dia! O primeiro café é por nossa conta!"
} else if (horario >=12 && horario <=18){
    saudacao.textContent ="Boa tarde! Precisa de energia para programar?"
} else if(horario >18){
    saudacao.textContent ="Boa noite! Um descafeinado para não perder o sono?"
}

// Destaque do Barista - Mouse e ClassList
const ratoInteracao = document.querySelector('#banner-especialidade')
ratoInteracao.addEventListener('mouseover', () => {
    ratoInteracao.classList.add('aroma-destaque')
})

ratoInteracao.addEventListener('mouseout', () => {
    ratoInteracao.classList.remove('aroma-destaque')
})

// Calculadora - Input e Value
const quantiaCafes = document.querySelector('#qtd-cafes')
const valorConta = document.querySelector('#total-pagar')

if(quantiaCafes && valorConta){
    quantiaCafes.addEventListener('input', () => {
        const precoIndividual = 12.00
        const total = Number(quantiaCafes.value) * precoIndividual
        valorConta.textContent = `R$ ${total.toFixed(2)}`
})    
}
    
// Fazer pedido - Click, Validação e Concatenação
const botaoPedido = document.querySelector('#btn-pedir')
const texto = document.querySelector('#nome-cafe')
const listaPedidos = document.querySelector('#lista-pedidos')

if (texto == ""){
    window.alert("Por favor, digite o nome de um café")
} else {
    listaPedidos.innerHTML += "☕ Pedido: `${texto}` 🍰"
}


// Limpar tudo - Limpeza Total e Focus
const cancelarTudo = document.querySelector('#btn-cancelar')

cancelarTudo.addEventListener('click', () => {
    listaPedidos.innerHTML == "",
    texto.value == "",
    texto.value.focus() 
})