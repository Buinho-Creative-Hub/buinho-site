# buinho-site

Clone programado do **www.buinho.pt** (WordPress) — site estático, sem dependências, pronto para substituir o WordPress no cPanel.

## O que é

- 6 páginas: Home, About, FabLab, Residency, Educativo, Contact
- Bilingue **EN/PT** com toggle no menu (persistido em `localStorage`) — o PT foi retraduzido de fresco a partir do conteúdo EN atual (o PT do WordPress estava desatualizado)
- Conteúdos, fotos e PDFs reais extraídos do site WordPress atual
- Galeria com os 38 projetos dos residentes (`assets/js/portfolio-data.js`)
- Design: brand guidelines Buinho (azul #2364ff, fonte Asap), responsivo com menu mobile

## Estrutura

```
index.html / about.html / fablab.html / residency.html / educativo.html / contact.html
assets/css/style.css        — estilos (design tokens no topo)
assets/js/main.js           — toggle EN/PT, menu mobile, galeria
assets/js/portfolio-data.js — dados dos projetos dos residentes
assets/img/                 — fotos reais do buinho.pt (+ portfolio/)
assets/docs/                — PDFs (equipment list, fab charter, safety rules, guia residências 2025)
```

## Testar localmente

```
python -m http.server 8351
```

## Deploy (cPanel)

É um site 100% estático — basta copiar o conteúdo da pasta para `public_html/`.
Os links da galeria de projetos apontam para as páginas `portfolio_page/` do WordPress
atual; quando o WordPress for desligado, substituir por páginas próprias ou remover os links.
