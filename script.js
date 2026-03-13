let nomeUsuario = document.getElementById("nomeUsuario");
let btnMensagem = document.querySelector("#btnMensagem");
let mensagem = document.getElementById("mensagem");

btnMensagem.addEventListener("click", () => {

    mensagem.innerText = "Olá " + nomeUsuario.value + ", seja bem-vindo!";
    mensagem.className = "text-success fw-bold";

});