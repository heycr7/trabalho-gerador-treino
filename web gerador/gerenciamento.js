
// ==========================
// CRONÔMETRO DE DESCANSO
// ==========================

let tempo = 60;
let contador = null;

const displayTempo = document.getElementById("tempo");
const botao = document.getElementById("iniciar");

// quando clicar no botão
botao.addEventListener("click", function () {

    tempo = 60;
    displayTempo.innerText = tempo;

    // para contador anterior
    clearInterval(contador);

    // inicia contagem
    contador = setInterval(function () {

        tempo--;

        displayTempo.innerText = tempo;

        if (tempo <= 0) {

            clearInterval(contador);
            displayTempo.innerText = "Fim!";
        }

    }, 1000);

});


// ==========================
// CHECKLIST DO TREINO
// ==========================

const treinoSalvo = localStorage.getItem("treinoGerado");
const container = document.getElementById("listaTreino");

if (treinoSalvo) {

    let temp = document.createElement("div");
    temp.innerHTML = treinoSalvo;

    // pegar todos os títulos dos dias
    let dias = temp.querySelectorAll("h4");

    dias.forEach(function (dia) {

        // criar título do dia
        let titulo = document.createElement("h3");
        titulo.textContent = dia.textContent;
        container.appendChild(titulo);

        // pegar tabela do dia
        let tabela = dia.nextElementSibling;

        // pegar nomes dos exercícios
        let exercicios = tabela.querySelectorAll("tr td:first-child");

        exercicios.forEach(function (exercicio) {

            let label = document.createElement("label");
            let checkbox = document.createElement("input");

            checkbox.type = "checkbox";

            label.appendChild(checkbox);
            label.append(" " + exercicio.textContent);

            container.appendChild(label);
            container.appendChild(document.createElement("br"));

        });

    });

} else {

    container.innerHTML = "Nenhum treino foi gerado ainda.";

}

