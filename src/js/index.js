const botaoDeBusca = document.getElementById("btn-busca");

botaoDeBusca.addEventListener("click", async () => {
    const local = document.getElementById("input-busca").value.trim();
    if (!local) return;
    const dados = await buscarDadosDoLocal(local);
    if (dados) {
        preencherDadosNaTela(dados, local);
    }
});

async function buscarDadosDoLocal(local) {
    try {
        const apiUrl = `https://wttr.in/${local}?format=j1&lang=pt`;
        const resposta = await fetch(apiUrl);

        if (!resposta.ok) return null;

        const dados = await resposta.json();
        // Valida se a API de fato retornou a estrutura do clima
        if (!dados.current_condition || !dados.weather || !dados.nearest_area) {
            alert("Não foi possível encontrar dados meteorológicos para este local.");
            return null;
        }
        return dados;
    } catch (erro) {
        alert("Erro ao buscar os dados do clima. Tente novamente.");
        return null;
    }
}

function preencherDadosNaTela(dados, local) {
    const temperatura = dados.current_condition[0].temp_C;
    const condicao = dados.current_condition[0].lang_pt[0].value;
    const umidade = dados.current_condition[0].humidity;
    const velocidadeDoVento = dados.current_condition[0].windspeedKmph;
    const codigoCondicao = dados.current_condition[0].weatherCode;

    // Formata o que o usuário digitou (ex: "brasilia" -> "Brasilia")
    const nomeFormatado = local.charAt(0).toUpperCase() + local.slice(1);

    const ehDia = checarSeEDia(dados);
    const urlDoIcone = obterIconeClima(codigoCondicao, ehDia);

    // Preenchimento no HTML com o nome digitado formatado
    document.getElementById("cidade").textContent = nomeFormatado;
    document.getElementById("temperatura").textContent = `${temperatura} °C`;
    document.getElementById("condicao").textContent = condicao;
    document.getElementById("umidade").textContent = `${umidade}%`;
    document.getElementById("velocidade-do-vento").textContent = `${velocidadeDoVento} km/h`;

    document.getElementById("icone-condicao").setAttribute("src", urlDoIcone);
}

function checarSeEDia(dados) {
    try {
        // Tenta pegar a hora atual local fornecida na previsao horária ou no fuso
        // Se a busca falhar em retornar a hora local, usa o UV Index como fallback
        const uvIndex = parseInt(dados.current_condition[0].uvIndex || "0");

        // Se a API retornar astrononomia do local
        if (dados.weather && dados.weather[0] && dados.weather[0].astronomy) {
            const astronomia = dados.weather[0].astronomy[0];
            const horaAtualStr = dados.current_condition[0].localObsDateTime || "";
            // Se tiver UV > 0 é dia garantido
            if (uvIndex > 0) return true;
        }
        // Lógica de fallback confiável baseada no UV Index e na condição
        return uvIndex > 0;
    } catch (e) {
        return true; // Padrão dia caso algo falhe
    }
}

function obterIconeClima(codigo, ehDia) {
    const imgNuvem = "https://cdn.jsdelivr.net/gh/basmilius/weather-icons@dev/production/fill/svg/cloudy.svg";
    const imgChuva = "https://cdn.jsdelivr.net/gh/basmilius/weather-icons@dev/production/fill/svg/rain.svg";
    const imgTempestade = "https://cdn.jsdelivr.net/gh/basmilius/weather-icons@dev/production/fill/svg/thunderstorms.svg";

    const icones = {
        "113": {
            dia: "https://cdn.jsdelivr.net/gh/basmilius/weather-icons@dev/production/fill/svg/clear-day.svg",
            noite: "https://cdn.jsdelivr.net/gh/basmilius/weather-icons@dev/production/fill/svg/clear-night.svg"
        },
        "116": {
            dia: "https://cdn.jsdelivr.net/gh/basmilius/weather-icons@dev/production/fill/svg/partly-cloudy-day.svg",
            noite: "https://cdn.jsdelivr.net/gh/basmilius/weather-icons@dev/production/fill/svg/partly-cloudy-night.svg"
        },
        "119": {
            dia: "https://cdn.jsdelivr.net/gh/basmilius/weather-icons@dev/production/fill/svg/partly-cloudy-day.svg",
            noite: "https://cdn.jsdelivr.net/gh/basmilius/weather-icons@dev/production/fill/svg/partly-cloudy-night.svg"
        },
        "122": imgNuvem,
        "266": imgChuva,
        "296": imgChuva,
        "308": imgChuva,
        "386": imgTempestade,
        "389": imgTempestade
    };

    const iconePadrao = "https://cdn.jsdelivr.net/gh/basmilius/weather-icons@dev/production/fill/svg/not-available.svg";
    const opcaoIcone = icones[codigo] || iconePadrao;

    if (typeof opcaoIcone === "string") {
        return opcaoIcone;
    }

    return ehDia ? opcaoIcone.dia : opcaoIcone.noite;
}