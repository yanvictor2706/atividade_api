async function create(data) {
    const REPONSE = await fetch("http://localhost:3000/usuários", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    return REPONSE;
}

let form = document.querySelector("form");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let dados = new FormData(form);

    let sendData = {
        id: crypto.randomUUID(),
        nome: dados.get("nome"),
        email: dados.get("email"),
        senha: dados.get("senha")
    };


if(sendData.nome === "" || sendData.email === "" || sendData.senha === ""){
    alert("Nâo pode ser em branco");
    return;
}
if(!sendData.email.includes("@"))
    alert("email inválido");
{
    alert("Cadastro realizado com sucesso!")
}
})