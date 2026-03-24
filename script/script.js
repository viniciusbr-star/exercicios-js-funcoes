// === Área do Aluno === //

// Bloco 1:
//Exercicio 1
function limparCadastro() {
    const nomeCompleto = document.getElementById("inputNome").value 
    
    let primeiroNome = nomeCompleto.trim().split(" ")[0].toLowerCase();
    console.log(primeiroNome)
    document.getElementById("res1").innerText = primeiroNome;
}

// Exercício 2
function verificar() {
    const emailDigitado = document.getElementById("campoEmail").value;
    const resultado = emailDigitado.toLowerCase().endsWith("@gmail.com");
    const elementoSaida = document.getElementById("resultadoEmail"); 


    if (resultado) {
        elementoSaida.innerText = "E-mail aceito!";
    } else {
        elementoSaida.innerText = "Erro: Use um e-mail @gmail.com";
    }
}

// Exercicio 3
function esconderCaracteres() {
    const numero = document.getElementById("campoCartao").value;
    const ultimos4 = numero.slice(-4);
    const mascarado = ultimos4.padStart(16, "*");
    
    document.getElementById("res3").innerText = mascarado;
}

// Exercicio 4
function localizarUsuario(){
    const str = "admin:felipe:gerente";
    const primeiro = str.indexOf(":")
    const ultimo = str.lastIndexOf(":")
    document.getElementById("res4").innerText = `Primeiro: ${primeiro}, Último: ${ultimo}`;
}

// Exercicio 5
function geradorSlug(){
    const titulo = document.getElementById("campoSlug").value;
    const slug = titulo.toLowerCase().trim().replaceAll(" ", "-");
    document.getElementById("res5").innerText = slug;
}

// Exercicio 6
function censura(){
    const frase = document.getElementById("campoCensura").value;
    const novaFrase = frase.replace("erro", "sucesso");
    
    document.getElementById("res6").innerText = novaFrase;
}

// Exercicio 7
function url(){
    const urlInicial = document.getElementById("campoURL").value;
    const urlFinal = urlInicial.substring(8, 14);

    document.getElementById("res7").innerText = urlFinal;
}

// Exercicio 8
function contagemCaracter(){
 const texto = document.getElementById("campoMensagem").value;
    const tamanho = texto.length;
    const msg = tamanho <= 160 ? `✅ ${tamanho} caracteres` : `❌ Limite excedido (${tamanho}/160)`;
    document.getElementById("res8").innerText = msg;
}

// Exercicio 9
function formatarCPF() {
    const cpf = document.getElementById("campoCPF").value;
    const formatado = `${cpf.slice(0,3)}.${cpf.slice(3,6)}.${cpf.slice(6,9)}-${cpf.slice(9)}`;
    document.getElementById("res9").innerText = formatado;
}

// Exercicio 10
function repetirAlerta(){
    const alerta = document.getElementById("campoRepeticao").value;
    const repetido = (alerta + " ").repeat(3);
    document.getElementById("res10").innerText = repetido;
}

// Bloco 2: 
//Exercicio 11
function sortearAluno(){
    const numero = Math.floor(Math.random() * 30);
    document.getElementById("res11").innerText = numero;
}

// Exercicio 12
function arredondarNota(){
    const nota = parseFloat(document.getElementById("campoNota").value);
    document.getElementById("res12").innerText = Math.ceil(nota)
}

// Exercicio 13
function jogarDado() {
    const face = Math.floor(Math.random() * 6) + 1;
    document.getElementById("res13").innerText = "Dado: " + face;
}

// Exercicio 14
function precoInteiro(){
    const preco = document.getElementById("campoPreco").value;
    const inteiro = Math.trunc(preco);
    document.getElementById("res14").innerText = inteiro;
}

// Exercicio 15
function raiz(){
    const numero = document.getElementById("campoRaiz").value;
    const raiz = Math.sqrt(numero);
    document.getElementById("res15").innerText = raiz;
}

// Exercicio 16
function calcularHipotenusa() {
    const h = Math.hypot(3, 4);
    document.getElementById("res16").innerText = "Hipotenusa de 3 e 4: " + h;
}

// Exercicio 17
function acharMenor() {
    const precos = [50, 20, 100, 80];
    const menor = Math.min(...precos);
    document.getElementById("res17").innerText = "O menor preço é: " + menor;
}

// Exercicio 18
function elevarDois(){
    const numero = 2;
    const elevado = Math.pow(numero, 10);
    document.getElementById("res18").innerText = elevado;
}

// Exercicio 19
function converterTemperatura() {
    const celsius = parseFloat(document.getElementById("campoTemperatura").value);
    const fahrenheit = (celsius * 9/5) + 32;
    document.getElementById("res19").innerText = Math.round(fahrenheit) + "°F";
}

// Exercicio 20
function verificarSinal(){
    const numero = parseFloat(document.getElementById("campoSinal").value);
    const sinal = Math.sign(numero);
    let msg = "";
    if (sinal === 1) msg = "Positivo";
        else if (sinal === -1) msg = "Negativo";
        else msg = "Zero";
    document.getElementById("res20").innerText = msg
}

// Bloco 3:
// Exercicio 21
function relogioSimples() {
    const agora = new Date();
    const hh = String(agora.getHours()).padStart(2, '0');
    const mm = String(agora.getMinutes()).padStart(2, '0');
    document.getElementById("res21").innerText = `${hh}:${mm}`;
}

// Exercicio 22
function contagemAnoNovo() {
    const agora = new Date();
    const proximoAno = agora.getFullYear() + 1;
    const anoNovo = new Date(proximoAno, 0, 1);
    const diferenca = anoNovo - agora; // Resultado em milissegundos
    
    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    document.getElementById("res22").innerText = `Faltam ${dias} dias para ${proximoAno}!`;
}

// Exercicio 23
function descobrirDiaSemana() {
    const dataDigitada = document.getElementById("input23").value;
    const data = new Date(dataDigitada);
    const diasSemana = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado", "Domingo"];
    
    document.getElementById("res23").innerText = diasSemana[data.getDay()];
}

// Exercicio 24
function calcularVencimento() {
    const dataCompra = new Date(document.getElementById("input24").value);
    dataCompra.setDate(dataCompra.getDate() + 3);
    
    document.getElementById("res24").innerText = dataCompra.toLocaleDateString('pt-BR');
}

// Exercicio 25
function verificarMaioridade() {
    const nasc = new Date(document.getElementById("input25").value);
    const hoje = new Date();
    let idade = hoje.getFullYear() - nasc.getFullYear();
    const m = hoje.getMonth() - nasc.getMonth();
    
    if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) {
        idade--;
    }
    
    document.getElementById("res25").innerText = idade >= 18 ? "Maior de idade" : "Menor de idade";
}

// Exercicio 26
function gerarTimestamp() {
    document.getElementById("res26").innerText = Date.now();
}

// Exercicio 27
function calcularDiferencaAnos(dataAntiga, dataNova) {
    const inicio = new Date(dataAntiga);
    const fim = new Date(dataNova);
    const diferencaAnos = fim.getFullYear() - inicio.getFullYear();
    return diferencaAnos;
}

// Exercicio 28
function buscarClientes() {
    const nomes = ["Ana Maria", "Vinícius Oliveira", "Felipe Gerente", "Maria Clara"];
    const termo = document.getElementById("input28").value.toLowerCase();
    
    const filtrados = nomes.filter(nome => nome.toLowerCase().includes(termo));
    document.getElementById("res28").innerText = filtrados.join(", ");
}

// Exercicio 29
function simularFinanciamento() {
    const valorTotal = parseFloat(document.getElementById("input29Valor").value);
    const parcelas = parseInt(document.getElementById("input29Parcelas").value);
    const nomeCliente = document.getElementById("input29Nome").value.trim();
    
    const valorParcela = Math.ceil(valorTotal / parcelas);
    const idAleatorio = Math.floor(Math.random() * 1000);
    
    document.getElementById("res29").innerText = 
        `Cliente: ${nomeCliente} (ID: ${idAleatorio}) - Parcela: R$ ${valorParcela},00`;
}

// Exercicio 30
function formatarParaReal() {
    const valor = parseFloat(document.getElementById("input30").value);
    const formatador = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
    
    document.getElementById("res30").innerText = formatador.format(valor);
}