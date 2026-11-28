# Artemis — Webvitrine

Site de apresentação do Artemis, feito com HTML, CSS e JavaScript puros (sem etapa de build).

```
webvitrine/
├── index.html          # página única
├── vercel.json         # cabeçalhos de segurança e cache para a Vercel
└── assets/
    ├── css/style.css   # estilos e tokens de cor/tipografia (iguais ao Figma)
    ├── js/main.js      # menu móvel, link ativo e ano do rodapé
    └── img/            # fotos, logos, favicon e imagem de compartilhamento
```

## Rodar localmente

Na pasta `webvitrine`:

```powershell
python -m http.server 5500
```

Depois abra http://localhost:5500.

## Onde o site fica

- **Projeto** (`RgoSL/Artemis`, branch `webvitrine`): o site fica na pasta `webvitrine/`. É aqui que se edita.
- **Publicação** (`EnzoCostaPaz/WebVitrine-Artemis`, branch `main`): cópia só da pasta, com o `index.html` na raiz. É este repositório que a Vercel usa.

## Publicar na Vercel

1. Na Vercel, clique em **Add New → Project** e importe `EnzoCostaPaz/WebVitrine-Artemis`.
2. Em **Framework Preset**, escolha **Other**. Deixe **Root Directory**, **Build Command** e **Output Directory** como estão.
3. Clique em **Deploy**.

> Se um dia importar o repositório do projeto (`RgoSL/Artemis`) em vez do de publicação, escolha `webvitrine` como **Root Directory** e `webvitrine` como **Production Branch**.

## Atualizar o site publicado

Depois de commitar as mudanças na branch `webvitrine` do projeto, rode na raiz do projeto (`F:\Faculdade\PI\Artemis`):

```powershell
git push vitrine "$(git subtree split --prefix=webvitrine):main"
```

O comando separa só a pasta `webvitrine` e envia para o repositório de publicação. A Vercel atualiza o site sozinha.

## Acessibilidade aplicada

- Estrutura semântica: `header`, `nav`, `main`, `section` com `aria-labelledby`, `footer` e hierarquia de títulos h1 → h2 → h3.
- Link "Pular para o conteúdo" como primeiro item do teclado.
- `alt` em todas as imagens com conteúdo; ícones decorativos com `aria-hidden="true"`.
- Links e botões sempre com texto visível. O nome acessível começa pelo texto visível (WCAG 2.5.3), o que permite comandos de voz como "clicar GitHub".
- Links externos avisam "(abre em nova aba)" para leitores de tela.
- Alvos de clique com no mínimo 44px (botões com 56px).
- Foco visível de 3px que muda de cor conforme o fundo.
- Contraste de texto ≥ 4.5:1 em todos os pares de cor.
- Tamanhos em `rem`, respeitando o tamanho de fonte do navegador; texto alinhado à esquerda.
- Menu móvel com `aria-expanded`/`aria-controls`, fecha com Esc. Sem JavaScript, os links continuam visíveis.
- Respeita `prefers-reduced-motion` e o modo de alto contraste do Windows (`forced-colors`).

## Pendências antes de publicar

- [ ] Trocar o e-mail e o telefone de exemplo no rodapé.
- [ ] Apontar "Instalar o Artemis" e "Instalar extensão" para os links reais de download.
- [ ] Inserir os vídeos com legendas `.vtt` (instruções em comentário no `index.html`).
- [ ] Depois do primeiro deploy, trocar o `og:image` pelo endereço completo do site.
