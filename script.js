let inputTarefa = document.getElementById("inputTarefa");
let btnAdicionar = document.getElementById("btnAdicionar");
let lista = document.getElementById("listaTarefas");
let mensagem = document.getElementById("mensagem");

btnAdicionar.addEventListener("click", () => {

    let texto = inputTarefa.value;

    // verificar se está vazio
    if(texto == ""){

        mensagem.innerText = "Tarefa vazia!";
        mensagem.className = "text-danger";

    }else{

        
        let novoItem = document.createElement("li");

        
        novoItem.innerText = texto;

        // adicionar na lista
        lista.appendChild(novoItem);

        
        inputTarefa.value = "";

       
        mensagem.innerText = "Tarefa adicionada com sucesso!";
        mensagem.className = "text-success";

    }

});

