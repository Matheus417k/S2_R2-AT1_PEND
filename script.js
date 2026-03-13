let inputTarefa = document.getElementById("inputTarefa");
let btnAdicionar = document.getElementById("btnAdicionar");
let lista = document.getElementById("listaTarefas");
let mensagem = document.getElementById("mensagem");

btnAdicionar.addEventListener("click", () => {

    let texto = inputTarefa.value;

    if (texto == "") {

        mensagem.innerText = "Tarefa vazia!";
        mensagem.className = "text-danger fw-bold";

    } else {

        let novoItem = document.createElement("li");

        // checkbox
        let check = document.createElement("input");
        check.type = "checkbox";

        // botão remover
        let btnRemover = document.createElement("button");
        btnRemover.innerText = "Remover";
        btnRemover.className = "btn btn-danger btn-sm";

        // texto da tarefa
        novoItem.innerText = texto + " ";

        // remover tarefa
        btnRemover.addEventListener("click", () => {
            novoItem.remove();
        });

        // marcar como concluída
        check.addEventListener("change", () => {

            if (check.checked) {
                novoItem.style.textDecoration = "line-through";
            } else {
                novoItem.style.textDecoration = "none";
            }

        });

        novoItem.appendChild(check);
        novoItem.appendChild(btnRemover);

        lista.appendChild(novoItem);

        inputTarefa.value = "";

        mensagem.innerText = "Tarefa adicionada com sucesso!";
        mensagem.className = "text-success fw-bold";

    }

});