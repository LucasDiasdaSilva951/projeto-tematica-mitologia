menu = document.querySelector('.menu');

function clickMenu() {
    if (menu.style.display == "block") {
        menu.style.display = 'none'
    } else {
        menu.style.display = 'block'
    }
}

const criaturas = [
    "criaturas-literarias-lendarias/balrog.html",
    "criaturas-literarias-lendarias/dracula.html",
    "criaturas-literarias-lendarias/frankstein.html",

    "cultura-celta/banshee.html",
    "cultura-celta/cu-sith.html",
    "cultura-celta/kelpie.html",
    "cultura-celta/puca.html",

    "cultura-judaico-cristã/beemote.html",
    "cultura-judaico-cristã/leviata.html",

    "cultura-medieval-europeia/basilisco.html",
    "cultura-medieval-europeia/grifo.html",

    "cultura-mesopotâmica/lamassu.html",
    "cultura-mesopotâmica/tiamat.html",

    "folclore-brasileiro/boitata.html",
    "folclore-brasileiro/boto-cor-de-rosa.html",
    "folclore-brasileiro/cabeca-de-cuia.html",
    "folclore-brasileiro/caboclo-d-agua.html",
    "folclore-brasileiro/caipora.html",
    "folclore-brasileiro/capelobo.html",
    "folclore-brasileiro/cobra-grande.html",
    "folclore-brasileiro/comadre-fulozinha.html",
    "folclore-brasileiro/corpo-seco.html",
    "folclore-brasileiro/cuca.html",
    "folclore-brasileiro/curupira.html",
    "folclore-brasileiro/iara.html",
    "folclore-brasileiro/lobisomem.html",
    "folclore-brasileiro/mae-de-ouro.html",
    "folclore-brasileiro/mapinguari.html",
    "folclore-brasileiro/matinta-pereira.html",
    "folclore-brasileiro/mula-sem-cabeca.html",
    "folclore-brasileiro/pe-de-garrafa.html",
    "folclore-brasileiro/perna-cabeluda.html",
    "folclore-brasileiro/pisadeira.html",
    "folclore-brasileiro/saci-perere.html",

    "horror-contemporaneo/big-charlie.html",
    "horror-contemporaneo/bridge-worm.html",
    "horror-contemporaneo/cartoon-cat.html",
    "horror-contemporaneo/long-horse.html",
    "horror-contemporaneo/siren-head.html",
    "horror-contemporaneo/the-lamb.html",

    "horror-cosmico/azathoth.html",
    "horror-cosmico/cthulhu.html",
    "horror-cosmico/dagon.html",
    "horror-cosmico/hastur.html",
    "horror-cosmico/nyarlathothep.html",
    "horror-cosmico/shub-niggurath.html",
    "horror-cosmico/yog-sothoth.html",

    "mitologia-chinesa/jiangshi.html",
    "mitologia-chinesa/nian.html",
    "mitologia-chinesa/qilin.html",

    "mitologia-egípcia/ammit.html",
    "mitologia-egípcia/apep.html",
    "mitologia-egípcia/bennu.html",
    "mitologia-egípcia/esfinge.html",

    "mitologia-eslava/baba-yaga.html",
    "mitologia-eslava/rusalka.html",

    "mitologia-grega/caribdis.html",
    "mitologia-grega/cerbero.html",
    "mitologia-grega/ciclope.html",
    "mitologia-grega/cila.html",
    "mitologia-grega/hidra-de-lerna.html",
    "mitologia-grega/medusa.html",
    "mitologia-grega/minotauro.html",
    "mitologia-grega/quimera.html",
    "mitologia-grega/tifão.html",

    "mitologia-hindu/garuda.html",
    "mitologia-hindu/hanuman.html",
    "mitologia-hindu/naga.html",
    "mitologia-hindu/rakshasa.html",

    "mitologia-japonesa/jorōgumo.html",
    "mitologia-japonesa/kappa.html",
    "mitologia-japonesa/kitsune.html",
    "mitologia-japonesa/oni.html",
    "mitologia-japonesa/tengu.html",
    "mitologia-japonesa/yamata-no-orochi.html",
    "mitologia-japonesa/yuki-onna.html",

    "mitologia-nórdica-e-foclore-escandinavo/draugr.html",
    "mitologia-nórdica-e-foclore-escandinavo/fenrir.html",
    "mitologia-nórdica-e-foclore-escandinavo/huldra.html",
    "mitologia-nórdica-e-foclore-escandinavo/jormungandr.html",
    "mitologia-nórdica-e-foclore-escandinavo/kraken.html",
    "mitologia-nórdica-e-foclore-escandinavo/níðhöggr.html",
    "mitologia-nórdica-e-foclore-escandinavo/nøkken.html",

    "outras-criaturas/argus.html",
    "outras-criaturas/avion.html",
    "outras-criaturas/barba.html",
    "outras-criaturas/basaran.html",
    "outras-criaturas/celosia.html",
    "outras-criaturas/cenobia.html",
    "outras-criaturas/dirge.html",
    "outras-criaturas/fatalis.html",
    "outras-criaturas/gaius.html",
    "outras-criaturas/gigante-de-fogo.html",
    "outras-criaturas/hydrus.html",
    "outras-criaturas/kuromori.html",
    "outras-criaturas/malus.html",
    "outras-criaturas/pelagia.html",
    "outras-criaturas/phaedra.html",
    "outras-criaturas/phalanx.html",
    "outras-criaturas/quadratus.html",
    "outras-criaturas/valus.html"
];

// Elementos da página
const campoPesquisa = document.querySelector("#ipesquisa");
const botaoPesquisa = document.querySelector("#pesquisa input[type='submit']");
const resultados = document.querySelector("#resultados-pesquisa");

// Catálogo das criaturas
const criaturasCatalogo = criaturas.map(caminho => {
    const partes = caminho.split("/");
    const arquivo = partes[partes.length - 1];

    const nome = arquivo
        .replace(".html", "")
        .replace(/[-_]/g, " ")
        .replace(/\b\p{L}/gu, letra => letra.toUpperCase());

    return {
        nome: nome,
        caminho: "../" + caminho
    };
});

// Normalização do texto
function normalizar(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

// Pesquisa
function pesquisar() {
    const termo = normalizar(campoPesquisa.value);

    if (termo === "") {
        resultados.textContent = "Digite o nome de uma criatura para pesquisar.";
        return;
    }

    // Salva o termo pesquisado durante a navegação
    sessionStorage.setItem("ultimaPesquisa", campoPesquisa.value);

    const encontrados = criaturasCatalogo.filter(criatura =>
        normalizar(criatura.nome).includes(termo)
    );

    if (encontrados.length === 0) {
        resultados.textContent = "Nenhuma criatura encontrada. Tente outro termo.";
        return;
    }

    if (encontrados.length === 1) {
        // Limpa o termo antes de abrir a ficha
        sessionStorage.removeItem("ultimaPesquisa");

        window.location.href = encontrados[0].caminho;
        return;
    }

    resultados.textContent =
        "Mais de uma criatura encontrada. Seja mais específico.";
}

// Limpa a barra ao entrar ou retornar à página de pesquisa
campoPesquisa.value = "";
sessionStorage.removeItem("ultimaPesquisa");

// Eventos
botaoPesquisa.addEventListener("click", pesquisar);

campoPesquisa.addEventListener("keydown", evento => {
    if (evento.key === "Enter") {
        evento.preventDefault();
        pesquisar();
    }
});

window.addEventListener("pageshow", () => {
    campoPesquisa.value = "";
    sessionStorage.removeItem("ultimaPesquisa");
});