const form = document.getElementById("formTreino");
const resultado = document.getElementById("treinoGerado");

// quando enviar o formulario
form.addEventListener("submit", function (event) {

    // impede recarregar a pagina
    event.preventDefault();

    // pega os valores escolhidos
    const objetivo = document.getElementById("objetivo").value;
    const dias = document.getElementById("dias").value;
    const nivel = document.getElementById("nivel").value;

    let treino = "";

    // treino para 4 dias
    if (dias === "4") {

        treino = `
<h3>Treino 4 dias por semana</h3>

<h4>Dia 1 - Peito</h4>
<table>
<tr>
<th>Exercício</th>
<th>Séries</th>
<th>Reps</th>
<th>Descanso</th>
</tr>

<tr>
<td>Flexão</td>
<td>4</td>
<td>10</td>
<td>60s</td>
</tr>

<tr>
<td>Supino</td>
<td>4</td>
<td>10</td>
<td>60s</td>
</tr>
</table>

<h4>Dia 2 - Costas</h4>
<table>
<tr>
<th>Exercício</th>
<th>Séries</th>
<th>Reps</th>
<th>Descanso</th>
</tr>

<tr>
<td>Remada</td>
<td>4</td>
<td>10</td>
<td>60s</td>
</tr>

<tr>
<td>Barra fixa</td>
<td>3</td>
<td>8</td>
<td>60s</td>
</tr>
</table>

<h4>Dia 3 - Pernas</h4>
<table>
<tr>
<th>Exercício</th>
<th>Séries</th>
<th>Reps</th>
<th>Descanso</th>
</tr>

<tr>
<td>Agachamento</td>
<td>4</td>
<td>10</td>
<td>60s</td>
</tr>

<tr>
<td>Afundo</td>
<td>3</td>
<td>12</td>
<td>60s</td>
</tr>
</table>

<h4>Dia 4 - Ombro e Abdômen</h4>
<table>
<tr>
<th>Exercício</th>
<th>Séries</th>
<th>Reps</th>
<th>Descanso</th>
</tr>

<tr>
<td>Elevação lateral</td>
<td>3</td>
<td>12</td>
<td>45s</td>
</tr>

<tr>
<td>Abdominal</td>
<td>3</td>
<td>15</td>
<td>30s</td>
</tr>
</table>
`;
    }

    // treino para 3 dias
    else if (dias === "3") {

        treino = `
<h3>Treino 3 dias por semana</h3>

<h4>Dia 1 - Peito e Tríceps</h4>
<table>
<tr>
<th>Exercício</th>
<th>Séries</th>
<th>Reps</th>
<th>Descanso</th>
</tr>

<tr>
<td>Flexão</td>
<td>4</td>
<td>10</td>
<td>60s</td>
</tr>

<tr>
<td>Supino</td>
<td>4</td>
<td>10</td>
<td>60s</td>
</tr>

<tr>
<td>Tríceps banco</td>
<td>3</td>
<td>12</td>
<td>45s</td>
</tr>
</table>

<h4>Dia 2 - Costas e Bíceps</h4>
<table>
<tr>
<th>Exercício</th>
<th>Séries</th>
<th>Reps</th>
<th>Descanso</th>
</tr>

<tr>
<td>Remada</td>
<td>4</td>
<td>10</td>
<td>60s</td>
</tr>

<tr>
<td>Barra fixa</td>
<td>3</td>
<td>8</td>
<td>60s</td>
</tr>

<tr>
<td>Rosca bíceps</td>
<td>3</td>
<td>12</td>
<td>45s</td>
</tr>
</table>

<h4>Dia 3 - Pernas</h4>
<table>
<tr>
<th>Exercício</th>
<th>Séries</th>
<th>Reps</th>
<th>Descanso</th>
</tr>

<tr>
<td>Agachamento</td>
<td>4</td>
<td>10</td>
<td>60s</td>
</tr>

<tr>
<td>Afundo</td>
<td>3</td>
<td>12</td>
<td>60s</td>
</tr>

<tr>
<td>Abdominal</td>
<td>3</td>
<td>15</td>
<td>30s</td>
</tr>
</table>
`;
    }

    // treino para 2 dias
    else if (dias === "2") {

        treino = `
<h3>Treino 2 dias por semana</h3>

<h4>Dia 1 - Superior</h4>
<table>
<tr>
<th>Exercício</th>
<th>Séries</th>
<th>Reps</th>
<th>Descanso</th>
</tr>

<tr>
<td>Flexão</td>
<td>3</td>
<td>12</td>
<td>60s</td>
</tr>

<tr>
<td>Remada</td>
<td>3</td>
<td>12</td>
<td>60s</td>
</tr>
</table>

<h4>Dia 2 - Inferior</h4>
<table>
<tr>
<th>Exercício</th>
<th>Séries</th>
<th>Reps</th>
<th>Descanso</th>
</tr>

<tr>
<td>Agachamento</td>
<td>3</td>
<td>12</td>
<td>60s</td>
</tr>

<tr>
<td>Abdominal</td>
<td>3</td>
<td>15</td>
<td>30s</td>
</tr>
</table>
`;
    }

    // mostra treino na tela
    resultado.innerHTML = treino;

    // salva dados no navegador
    const dadosTreino = {
        objetivo: objetivo,
        dias: dias,
        nivel: nivel
    };

    localStorage.setItem("ultimoTreino", JSON.stringify(dadosTreino));
    localStorage.setItem("treinoGerado", treino);

});