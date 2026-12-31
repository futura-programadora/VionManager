(function () {
    const form = document.getElementById("form-cadastro") || document.querySelector("form.cadastro");
    if (!form) return;

    const etapas = Array.from(form.querySelectorAll(".etapa-cadastro"));
    const indicadores = Array.from(document.querySelectorAll("[data-etapa-indicador]"));
    const planos = document.getElementById("planos");
    const opcoesPlano = Array.from(document.querySelectorAll(".plano-opcao"));
    const voltar = document.getElementById("voltar-etapa");
    const avancar = document.getElementById("avancar-etapa");
    const cadastrar = document.getElementById("cadastrar");
    const erro = document.getElementById("erro-etapa");
    const resumo = document.getElementById("resumo-cadastro");
    const mapaPlanos = {
        gratuito: "plano_gratuito",
        mensal: "plano_mensal",
        anual: "plano_anual"
    };

    let etapaAtual = 1;

    function mostrarErro(mensagem) {
        erro.hidden = !mensagem;
        erro.textContent = mensagem || "";
    }

    function atualizarPlanos() {
        opcoesPlano.forEach(function (botao) {
            const ativo = botao.dataset.plano === planos.value;
            botao.classList.toggle("selecionado", ativo);
            botao.setAttribute("aria-pressed", ativo ? "true" : "false");
        });
    }

    function textoCampo(id) {
        const campo = document.getElementById(id);
        return campo && campo.value.trim() ? campo.value.trim() : "Não informado";
    }

    function atualizarResumo() {
        const planoSelecionado = planos.options[planos.selectedIndex];
        const tipoEndereco = form.querySelector("select[name='']");
        const tipoTexto = tipoEndereco && tipoEndereco.value
            ? tipoEndereco.options[tipoEndereco.selectedIndex].text
            : "Não informado";

        resumo.innerHTML =
            "<div><dt>Plano</dt><dd>" + (planos.value ? planoSelecionado.text.trim() : "Não informado") + "</dd></div>" +
            "<div><dt>Empresa / profissão</dt><dd>" + textoCampo("nomeEmpresa") + "</dd></div>" +
            "<div><dt>CNPJ / CPF</dt><dd>" + textoCampo("CNPJ") + "</dd></div>" +
            "<div><dt>Responsável</dt><dd>" + textoCampo("responsavel") + "</dd></div>" +
            "<div><dt>Endereço</dt><dd>" + tipoTexto + "</dd></div>";
    }

    function mostrarEtapa(numero) {
        etapaAtual = numero;
        etapas.forEach(function (etapa) {
            etapa.hidden = Number(etapa.dataset.etapa) !== etapaAtual;
        });
        indicadores.forEach(function (item) {
            const n = Number(item.dataset.etapaIndicador);
            item.classList.toggle("ativa", n === etapaAtual);
            item.classList.toggle("concluida", n < etapaAtual);
        });
        voltar.hidden = etapaAtual === 1;
        avancar.hidden = etapaAtual === 4;
        cadastrar.hidden = etapaAtual !== 4;
        mostrarErro("");
        if (etapaAtual === 4) atualizarResumo();
    }

    function podeAvancar() {
        if (etapaAtual === 1 && !planos.value) {
            mostrarErro("Selecione um plano para continuar.");
            return false;
        }
        return true;
    }

    opcoesPlano.forEach(function (botao) {
        botao.addEventListener("click", function () {
            planos.value = botao.dataset.plano;
            atualizarPlanos();
            mostrarErro("");
        });
    });

    planos.addEventListener("change", atualizarPlanos);

    avancar.addEventListener("click", function () {
        if (!podeAvancar()) return;
        mostrarEtapa(Math.min(4, etapaAtual + 1));
    });

    voltar.addEventListener("click", function () {
        mostrarEtapa(Math.max(1, etapaAtual - 1));
    });

    indicadores.forEach(function (item) {
        item.addEventListener("click", function () {
            const destino = Number(item.dataset.etapaIndicador);
            if (destino < etapaAtual) mostrarEtapa(destino);
        });
    });

    const planoUrl = new URLSearchParams(window.location.search).get("plano");
    if (planoUrl && mapaPlanos[planoUrl]) {
        planos.value = mapaPlanos[planoUrl];
    }

    atualizarPlanos();
    mostrarEtapa(1);
})();
