let inputTarefa = document.getElementById("inputTarefa");
let btnAdicionar = document.getElementById("btnAdicionar");
let lista = document.getElementById("listaTarefas");
let mensagem = document.getElementById("mensagem");

btnAdicionar.addEventListener("click", () => {

    let texto = inputTarefa.value;

    // verifica se não esta vazio
    if(texto == ""){

        mensagem.innerText = "Tarefa vazia!";
        mensagem.className = "text-danger";

    }else{
 
        let novoItem = document.createElement("li");
        novoItem.innerText = texto + " ";

        
        let btnRemover = document.createElement("button");
        btnRemover.innerText = "Remover";
        btnRemover.className = "btn btn-danger btn-sm ms-2";

       
        btnRemover.addEventListener("click", () => {
            novoItem.remove();
        });

       
        novoItem.appendChild(btnRemover);

       
        lista.appendChild(novoItem);

        inputTarefa.value = "";

        
        mensagem.innerText = "Tarefa adicionada com sucesso!";
        mensagem.className = "text-success";

    }

});
