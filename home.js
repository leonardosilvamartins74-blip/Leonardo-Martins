const tituloMural = document.getElementById("tituloMural");

const boasVindas = document.getElementById("boasVindas");

const criarPostagem = document.getElementById("criarPostagem");

const destacarMural = document.getElementById("destacarMural");

const mural = document.getElementById("mural");

const mensagemMural = document.getElementById("mensagemMural");

console.log(tituloMural);

console.log(mural);

boasVindas.textContent = "Seja bem-vindo ao Mural do Visitante!";

let contador = 1;

criarPostagem.addEventListener("click", () => {

    const postagem = document.createElement("div");

    postagem.textContent = "Postagem número " + contador;

    postagem.classList.add("postagem");

    postagem.classList.add("destaque");

    mural.appendChild(postagem);

    mensagemMural.innerHTML = "<strong>Sucesso!</strong> Nova postagem criada.";

    contador++;

});

destacarMural.addEventListener("click", () => {

    mural.classList.toggle("muralDestacado");

});