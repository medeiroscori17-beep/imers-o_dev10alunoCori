const cardContainer = document.querySelector(".cardContainer");
const campoBusca = document.querySelector("#campo-busca");
const infoBox = document.querySelector(".info-box");
let dados = [];

// Função para carregar os dados do JSON uma única vez
async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
    }
}

function iniciarBusca() {
    const termoBusca = campoBusca.value.trim().toLowerCase();
    let resultados = [];

    if (termoBusca) { // Só executa a busca se o termo não for vazio
        resultados = dados.filter(item => 
            item.nome.toLowerCase().includes(termoBusca) ||
            item.plataforma.toLowerCase().includes(termoBusca) ||
            item.area.toLowerCase().includes(termoBusca) ||
            item.tipo.toLowerCase().includes(termoBusca)
        );
    }
    renderizarCards(resultados);
}

function renderizarCards(cardsParaRenderizar) {
    cardContainer.innerHTML = ""; // Limpa os resultados anteriores

    // Esconde a caixa de informações sempre que renderizamos algo (cards ou mensagem)
    if (infoBox) {
        infoBox.style.display = "none";
    }

    if (cardsParaRenderizar.length === 0 && campoBusca.value.trim() !== "") {
        // Se não houver resultados e o campo de busca não estiver vazio, mostra a mensagem
        cardContainer.innerHTML = `
            <div class="sem-resultados">
                <img src="images/sem-resultados.png" alt="Nenhum resultado encontrado">
                <p>Nenhum resultado encontrado para sua busca.</p>
            </div>
        `;
        return; // Interrompe a função aqui
    }

    for (const dado of cardsParaRenderizar) {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p><strong>Área:</strong> ${dado.area}</p>
        <p><strong>Tipo:</strong> ${dado.tipo}</p>
        <p>${dado.descricao}</p>
        <p><strong>Duração:</strong> ${dado.duracao}</p>
        <p><strong>Plataforma:</strong> ${dado.plataforma}</p>
        <p><strong>Certificação:</strong> ${dado.certificacao === 'sim' ? '<span style="color: #33c160;">Sim</span>' : 'Não'}</p>
        <a href="${dado.link}" target="_blank">acesse aqui</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Adiciona um evento que limpa os resultados automaticamente se o campo de busca ficar vazio
campoBusca.addEventListener("input", () => {
    if (campoBusca.value.trim() === "") {
        cardContainer.innerHTML = ""; // Limpa os cards da tela
        // Mostra a caixa de informações novamente
        if (infoBox) {
            infoBox.style.display = "block";
        }
    }
});

// Carrega os dados assim que o script é executado
carregarDados();