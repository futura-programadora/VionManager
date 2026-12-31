(function () {
    const moeda = (n) =>
        n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

    function numero(texto) {
        if (texto == null) return 0;
        const limpo = String(texto)
            .replace(/[^\d,.-]/g, "")
            .replace(/\./g, "")
            .replace(",", ".");
        const valor = Number(limpo);
        return Number.isFinite(valor) ? valor : 0;
    }

    function definirLarguras(raiz, valores) {
        const total = valores.reduce((s, v) => s + v, 0);
        const fatias = raiz.querySelectorAll("[data-fatia]");
        fatias.forEach((el, i) => {
            const parte = total > 0 ? (valores[i] / total) * 100 : 0;
            el.style.width = parte + "%";
        });
        return total;
    }

    function anel(svg, percentual) {
        if (!svg) return;
        const circulo = svg.querySelector("[data-anel]");
        if (!circulo) return;
        const raio = Number(circulo.getAttribute("r"));
        const circ = 2 * Math.PI * raio;
        const p = Math.max(0, Math.min(100, percentual));
        circulo.style.strokeDasharray = circ;
        circulo.style.strokeDashoffset = circ - (circ * p) / 100;
    }

    function pintarPainel() {
        const vendas = numero(document.querySelector("[data-kpi='vendas']")?.textContent);
        const lucros = numero(document.querySelector("[data-kpi='lucros']")?.textContent);
        const clientes = numero(document.querySelector("[data-kpi='clientes']")?.textContent);
        const viz = document.querySelector("[data-viz='painel']");
        if (!viz) return;

        const vazio = viz.querySelector("[data-vazio]");
        const conteudo = viz.querySelector("[data-conteudo]");
        const temMovimento = vendas > 0 || lucros > 0 || clientes > 0;

        if (!temMovimento) {
            if (vazio) vazio.hidden = false;
            if (conteudo) conteudo.hidden = true;
            return;
        }

        if (vazio) vazio.hidden = true;
        if (conteudo) conteudo.hidden = false;

        const margem = vendas > 0 ? (lucros / vendas) * 100 : 0;
        anel(viz.querySelector("svg"), margem);
        const centro = viz.querySelector("[data-anel-valor]");
        if (centro) centro.textContent = margem.toFixed(0) + "%";
    }

    function pintarVendas() {
        const dia = numero(document.querySelector("[data-kpi='dia']")?.textContent);
        const mes = numero(document.querySelector("[data-kpi='mes']")?.textContent);
        const qtd = numero(document.querySelector("[data-kpi='qtd']")?.textContent);
        const bloco = document.querySelector("[data-viz='vendas']");
        if (!bloco) return;

        const vazio = bloco.querySelector("[data-vazio]");
        const conteudo = bloco.querySelector("[data-conteudo]");
        if (dia <= 0 && mes <= 0 && qtd <= 0) {
            if (vazio) vazio.hidden = false;
            if (conteudo) conteudo.hidden = true;
            return;
        }
        if (vazio) vazio.hidden = true;
        if (conteudo) conteudo.hidden = false;

        const pct = mes > 0 ? (dia / mes) * 100 : 0;
        anel(bloco.querySelector("svg"), pct);
        const centro = bloco.querySelector("[data-anel-valor]");
        if (centro) centro.textContent = pct.toFixed(0) + "%";

        const ticket = document.querySelector("[data-ticket]");
        if (ticket && qtd > 0) ticket.textContent = moeda(mes / qtd);

        const barra = bloco.querySelector("[data-barra-dia]");
        if (barra) barra.style.width = Math.min(100, pct) + "%";
    }

    function pintarFinanceiro() {
        const saldo = numero(document.querySelector("[data-kpi='saldo']")?.textContent);
        const receber = numero(document.querySelector("[data-kpi='receber']")?.textContent);
        const pagar = numero(document.querySelector("[data-kpi='pagar']")?.textContent);
        const bloco = document.querySelector("[data-viz='financeiro']");
        if (!bloco) return;

        const vazio = bloco.querySelector("[data-vazio]");
        const conteudo = bloco.querySelector("[data-conteudo]");
        const total = saldo + receber + pagar;
        if (total <= 0) {
            if (vazio) vazio.hidden = false;
            if (conteudo) conteudo.hidden = true;
            return;
        }
        if (vazio) vazio.hidden = true;
        if (conteudo) conteudo.hidden = false;

        definirLarguras(bloco, [saldo, receber, pagar]);
        const mapa = { saldo, receber, pagar };
        Object.keys(mapa).forEach((chave) => {
            const el = bloco.querySelector("[data-legenda='" + chave + "']");
            if (el) el.textContent = moeda(mapa[chave]);
        });
    }

    function pintarEstoque() {
        document.querySelectorAll("[data-estoque]").forEach((linha) => {
            const atual = numero(linha.getAttribute("data-atual"));
            const minimo = numero(linha.getAttribute("data-minimo"));
            const teto = Math.max(atual, minimo, 1);
            const barra = linha.querySelector("[data-medidor]");
            if (barra) barra.style.width = (atual / teto) * 100 + "%";
        });
    }

    document.querySelectorAll(".escolher-periodo button").forEach((botao) => {
        botao.addEventListener("click", () => {
            document.querySelectorAll(".escolher-periodo button").forEach((b) => b.classList.remove("ativo"));
            botao.classList.add("ativo");
        });
    });

    pintarPainel();
    pintarVendas();
    pintarFinanceiro();
    pintarEstoque();
})();
