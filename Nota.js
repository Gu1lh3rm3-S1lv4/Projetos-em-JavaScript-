//VIA NODE.JS
function primeiraEtapa(acertoProva, semCursado) {

    const numQuestoes = 20
    const notaMinAprov = 0.7
    const numSemestres = 3

    let nota = acertoProva / numQuestoes //CALCULA % NOTA
    console.log(nota);
    if ((nota >= notaMinAprov) || (semCursado >= numSemestres)) {//verefica os aprovados   
        return "aprovado!";
    }
    else {
        return "reprovado!"
    }

}
//ou alert no navegador
console.log(primeiraEtapa(14, 2));