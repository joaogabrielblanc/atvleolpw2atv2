const inputCep = document.getElementById("cep");
const erroMsg = document.getElementById("erro");

// MÁSCARA 99999-999
inputCep.addEventListener("input", function () {
    let valor = this.value.replace(/\D/g, ""); // só números

    if (valor.length > 5) {
        valor = valor.replace(/(\d{5})(\d)/, "$1-$2"); // coloca hífen
    }

    this.value = valor;
});

// CONSULTA AO PERDER O FOCO
inputCep.addEventListener("blur", async function () {
    let cep = this.value.replace(/\D/g, ""); // remove hífen

    erroMsg.textContent = "";

    // agora valida corretamente: 8 dígitos numéricos
    if (cep.length !== 8) {
        erroMsg.textContent = "CEP inválido! Use o formato 99999-999.";
        return;
    }

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const dados = await resposta.json();

        if ("erro" in dados) {
            erroMsg.textContent = "CEP inexistente.";
            return;
        }

        document.getElementById("logradouro").value = dados.logradouro;
        document.getElementById("bairro").value = dados.bairro;
        document.getElementById("cidade").value = dados.localidade;
        document.getElementById("uf").value = dados.uf;

    } catch (erro) {
        erroMsg.textContent = "Erro ao consultar o CEP.";
        console.error(erro);
    }
});
