

// cronometro de descanso

let tempo = 60
let contador = null

let displayTempo = document.getElementById("tempo")
let botao = document.getElementById("iniciar")

botao.addEventListener("click", function () {

    tempo = 60
    displayTempo.innerText = tempo

    clearInterval(contador)

    contador = setInterval(function () {

        tempo--

        displayTempo.innerText = tempo

        if (tempo <= 0) {

            clearInterval(contador)

            displayTempo.innerText = "Fim!"

        }

    }, 1000)

})

let treinoSalvo = localStorage.getItem("treinoGerado")

let container = document.getElementById("listaTreino")

if (treinoSalvo) {

let temp = document.createElement("div")

temp.innerHTML = treinoSalvo


// pegar todos os dias
let dias = temp.querySelectorAll("h4")

dias.forEach(function(dia){

// criar titulo do dia
let titulo = document.createElement("h3")
titulo.textContent = dia.textContent
container.appendChild(titulo)


// pegar a tabela que vem depois do dia
let tabela = dia.nextElementSibling

let exercicios = tabela.querySelectorAll("tr td:first-child")

exercicios.forEach(function(ex){

let label = document.createElement("label")

let checkbox = document.createElement("input")

checkbox.type = "checkbox"

label.appendChild(checkbox)

label.append(" " + ex.textContent)

container.appendChild(label)

container.appendChild(document.createElement("br"))

})

})

} else {

container.innerHTML = "Nenhum treino foi gerado ainda."

}