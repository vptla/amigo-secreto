// Lista para armazenar os nomes
let amigos = [];

// Seleção dos elementos HTML
const inputAmigo = document.getElementById('amigo');
const listaAmigos = document.getElementById('listaAmigos');
const resultado = document.getElementById('resultado');

// Função para adicionar um amigo
function adicionarAmigo() {
    const nome = inputAmigo.value.trim(); 

    if (nome === "") {
        alert("Por favor, insira um nome válido!");
        return;
    }

    amigos.push(nome); 
    atualizarLista(); 
    inputAmigo.value = ""; 
}

// Função para atualizar a lista visível de amigos
function atualizarLista() {
    listaAmigos.innerHTML = ""; 

    amigos.forEach((amigo, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${amigo}`;
        listaAmigos.appendChild(li);
    });
}

// Função para sortear um amigo
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Adicione pelo menos um amigo antes de sortear!");
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];

    // Exibir o resultado na lista de resultados
    const liResultado = document.createElement('li');
    liResultado.textContent = `O amigo secreto sorteado foi: ${amigoSorteado}!`;
    resultado.appendChild(liResultado);
}

// Permitir pressionar Enter para adicionar amigo
inputAmigo.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        adicionarAmigo();
    }
});
