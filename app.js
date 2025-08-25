//let titulo = document.querySelector('h1'); // h1 é o titulo do jogo
//titulo.innerHTML = 'Jogo do número secreto'; // Define o título do jogo

//let paragrafo = document.querySelector('p'); // Seleciona o parágrafo
//paragrafo.innerHTML = ' Escolha um número entre 1 e 10!'; // Define o texto do parágrafo
let listaDeNumerosSorteados = [];
let numeroLimite = 10;                                                            // Array para armazenar os números sorteados
let numeroSecreto = gerarNumeroAleatorio(); // Número secreto fixo para teste
                                           //let numeroSecreto = gerarNumeroAleatorio(); // Gera um número aleatório entre
let tentativas = 1; // Variável para contar o número de tentativas


function exibirTextoNaTela(tag, texto) {
let campo = document.querySelector(tag); // simplica os dois códigos acima, selecionando o elemento HTML com a tag especificada
campo.innerHTML =  texto;
responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2}); // Adiciona a funcionalidade de voz para ler o texto em voz alta

}
function exibirMensagemIniciar() {

    exibirTextoNaTela('h1', 'Jogo do número secreto'); // Chama a função para exibir o texto na tela
    exibirTextoNaTela('p' , 'Escolha um número entre 1 e 10!'); // Chama a função para exibir o texto na tela
}
// exibirMensagemIniciar(); // Chama a função para exibir a mensagem de início


function verificarChute() { // function - determenina uma responsabilidade,, Função para verificar o chute do usuário, precisa ser descritiva, para saber o que é para que serve
let chute = document.querySelector('input').value; // Pega o valor do input e converte para número inteiro
  if (chute == numeroSecreto)   {
    exibirTextoNaTela('h1' , 'Você acertou!'); // Chama a função para exibir o texto na tela
    let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa'; // Verifica se o número de tentativas é maior que 1, se sim, usa a palavra "tentativas", caso contrário, usa "tentativa"
    let mensagemTentativas = `Você descobriu o número secreto com ${tentativas}  ${palavraTentativa}!`; // Cria uma mensagem com o número de tentativas
    exibirTextoNaTela ( 'p', mensagemTentativas); // Chama a função para exibir o texto na tela
    document.getElementById('reiniciar').removeAttribute('disabled'); // Habilita o botão de reiniciar
  } else  {
    if (chute > numeroSecreto) { 
     exibirTextoNaTela('p' , 'O número secreto é menor!');       // Chama a função para exibir o texto na tela
  } else {
        exibirTextoNaTela('p' , 'O número secreto é maior!');   // Chama a função para exibir o texto na tela
  }   
    //tentativas =  tentativas + 1;
  tentativas++
  limparCampo()                                                         //console.log(chute == numeroSecreto); // Exibe uma mensagem no console quando o botão é clicado

}   
}                                            //textContent é usada para definir ou retornar o conteúdo de texto de um nó, o que garante que apenas o texto seja alterado, evitando problemas com elementos HTML dentro do cabeçalho            

function gerarNumeroAleatorio() { // Função para gerar um número aleatório entre 1 e 100
  let numeroEscolhido =  parseInt(Math.random() * numeroLimite + 1); // Gera um número aleatório entre 1 e 10 e inteiro e rotorna esse número
  let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length; // Verifica a quantidade de elementos na lista de números sorteados

  if (quantidadeDeElementosNaLista == numeroLimite) {
    listaDeNumerosSorteados = []; // Reseta a lista de números sorteados se já houver 10 números nela
   } 

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
      return gerarNumeroAleatorio(); // Se o número já foi sorteado, chama a função novamente para gerar outro número
} else {
  listaDeNumerosSorteados.push(numeroEscolhido); // Adiciona o número à lista de números sorteados
  console.log(listaDeNumerosSorteados); // Exibe a lista de números sorteados no console
  return numeroEscolhido; // Retorna o número escolhido
}

}
                                             // imput - campo onde o usuário digita o número   
function limparCampo() {
 chute = document.querySelector('input'); // Seleciona o campo de entrada   
chute.value = ''; // Limpa o campo de entrada

} // Função para limpar o campo de entrada

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio(); // Gera um novo número secreto
    limparCampo(); // Limpa o campo de entrada
    tentativas = 1; // Reseta o número de tentativas
    exibirMensagemIniciar(); // Exibe a mensagem de início novamente
    document.getElementById('reiniciar').setAttribute('disabled', 'true'); // Desabilita o botão de reiniciar, si vai haboilitar quando o usuário acertar o número
} // Função para reiniciar o jogo

exibirMensagemIniciar(); // Chama a função para exibir a mensagem de início
                          // numero. length - propriedade que retorna o número de caracteres em uma string
                          // parseInt - função que converte uma string em um número inteiro    