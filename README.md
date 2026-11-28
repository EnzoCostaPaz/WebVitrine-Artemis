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

## Publicar na Vercel

1. Envie o repositório para o GitHub.
2. Na Vercel, clique em **Add New → Project** e importe o repositório.
3. Em **Root Directory**, escolha `webvitrine`.
4. Em **Framework Preset**, escolha **Other**. Deixe **Build Command** e **Output Directory** vazios.
5. Clique em **Deploy**.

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
