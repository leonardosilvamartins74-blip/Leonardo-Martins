const titulo = document.getElementById("titulo");

const texto = document.getElementById("texto");

const entrar = document.getElementById("entrar");

const mensagem = document.getElementById("mensagem");

console.log(titulo);

mensagem.textContent = "Clique no botão para acessar o mural.";

titulo.style.color = "blue";

entrar.addEventListener("click", () => {

    mensagem.textContent = "Entrando no mural...";

});