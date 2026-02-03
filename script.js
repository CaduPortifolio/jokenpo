const botaoPedra = document.getElementById('pedra');
const botaoPapel = document.getElementById('papel');
const botaoTesoura = document.getElementById('tesoura');
const spanJogador = document.getElementById('span1');
const spanPC = document.getElementById('span2');
const spanEmpate = document.getElementById('spanEmpate');

botaoPedra.addEventListener('click', () => jogar('pedra'));
botaoPapel.addEventListener('click', () => jogar('papel'));
botaoTesoura.addEventListener('click', () => jogar('tesoura'));

jogar = (escolhaJogador) => {
    const opcoes = ["pedra", "papel", "tesoura"];
    const escolhaPC = opcoes[Math.floor(Math.random() * 3)];
    (escolhaJogador === escolhaPC) ? empate() :
    (escolhaJogador == "pedra" && escolhaPC == "tesoura" 
    || escolhaJogador == "papel" && escolhaPC == "pedra"
    || escolhaJogador == "tesoura" && escolhaPC == "papel") ? vitoria() : derrota();
}
empate = () => {

    spanEmpate.innerText = parseInt(spanEmpate.innerText) + 1;
}
vitoria = () => {
    spanJogador.innerHTML = parseInt(spanJogador.innerText) + 1;
}
derrota = () => {
    spanPC.innerHTML = parseInt(spanPC.innerText) + 1;  
}