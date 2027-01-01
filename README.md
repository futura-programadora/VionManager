# VionManager

![VionManager — gestão empresarial com mais controle e organização](docs/vionmanager-preview.jpg)

O **VionManager** é um sistema de gestão para pequenas empresas, acompanhado de um site institucional. A interface reúne vendas, estoque, clientes, financeiro e configurações em um painel único, com navegação pensada para computador, notebook, tablet e celular.

Este repositório é um **projeto de treinamento**. A versão funcional do produto **não está disponível para uso**.

## Aviso importante

- O projeto **não possui banco de dados**.
- Os arquivos em `php/` estão vazios e **não autenticam**, **não gravam** e **não consultam** informações.
- É possível entrar no painel com **dados fictícios**. Qualquer CNPJ/CPF ou e-mail, senha e confirmação de senha preenchidos no login abrem o sistema, porque não há validação real.
- Os números, nomes e tabelas exibidos no painel são **exemplos estáticos** para estudo da interface.
- Cadastro, recuperação de conta, contato e demais formulários **não enviam** dados para um servidor.
- Não use este repositório como sistema em produção e não informe dados reais de clientes, empresas ou pagamentos.

## Demonstração

A interface publicada para estudo está no GitHub Pages:

**[https://futura-programadora.github.io/VionManager/](https://futura-programadora.github.io/VionManager/)**

Para entrar no painel:

1. Abra a página de [login](https://futura-programadora.github.io/VionManager/site/pages/login.html).
2. Preencha os três campos com qualquer dado fictício, por exemplo:
   - CNPJ/CPF ou e-mail: `treino@vionmanager.local`
   - Senha: `123456`
   - Confirmar senha: `123456`
3. Clique em **Logar**. O formulário apenas redireciona para o painel.

O botão **Sair** volta para a tela de login.

## O que o projeto apresenta

### Site institucional

- Página inicial com apresentação do produto
- Detalhes, planos e diferenciais
- Serviços da VionTech
- Contato
- Login, cadastro em etapas e recuperação de conta
- Termos de uso e política de privacidade
- Páginas de erro 404 e 500

### Painel do sistema

- Painel principal com indicadores e atividade recente
- Clientes
- Vendas
- Produtos e estoque
- Financeiro
- Configurações
- Ajuda
- Saída do painel

## Tecnologias

- HTML
- CSS
- JavaScript
- Remix Icon
- Google Fonts (Fraunces e Outfit)

Não há backend ativo, API ou persistência de dados nesta versão.

## Como abrir localmente

1. Clone o repositório:

```bash
git clone https://github.com/futura-programadora/VionManager.git
cd VionManager
```

2. Sirva a pasta como site estático. Um exemplo com Python:

```bash
python -m http.server 5500
```

3. Acesse `http://127.0.0.1:5500/`.

Também é possível abrir o `index.html` em um servidor local como o WAMP, desde que a pasta do projeto esteja sendo servida por HTTP.

## Estrutura

```text
VionManager/
├── index.html                 # Página inicial do site
├── favicon.ico                # Ícones da marca
├── docs/
│   └── vionmanager-preview.jpg
├── site/                      # Site institucional e autenticação visual
│   ├── pages/
│   ├── styles/
│   ├── scripts/
│   └── images/
├── sistem/                    # Painel do sistema
│   ├── pages/
│   ├── styles/
│   ├── scripts/
│   └── images/
├── errors/                    # Páginas 404 e 500
└── php/                       # Arquivos vazios, sem integração ativa
```

## Versionamento

O repositório segue o Gitflow:

- `main`: versão publicada
- `develop`: integração das entregas
- `feature/*`: desenvolvimento de cada melhoria

## Créditos

Projeto desenvolvido pela equipe **VionTech** para estudo e treinamento em desenvolvimento web.

- Site da VionTech: [https://futura-programadora.github.io/VionTech-ofc/](https://futura-programadora.github.io/VionTech-ofc/)
- Contato de demonstração exibido no site: `viontechofc@gmail.com`
