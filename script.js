let item = document.getElementById("item");
let btnAdicionar = document.querySelector("#btnAdicionar");
let lista = document.getElementById("lista");

btnAdicionar.addEventListener("click", () => {

    lista.innerHTML = lista.innerHTML + "<li>" + item.value + "</li>";

});