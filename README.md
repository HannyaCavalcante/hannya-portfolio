# Portfólio — Hannya Cavalcante

Site/portfólio de **Hannya Cavalcante**, Product Designer.
HTML, CSS e JavaScript puros, sem build. Responsivo, com tema escuro (padrão) e claro,
português e inglês, cursor estilo Figma e animações de entrada que respeitam
`prefers-reduced-motion`.

## Estrutura
```
index.html           → Home: projetos, serviços, sobre, experiência e contato
projeto.html         → página de case, montada a partir de ?id=
processo.html        → como eu trabalho, etapa por etapa
404.html             → página não encontrada
styles.css           → tokens (cores, tipo, espaçamento) e todos os componentes
script.js            → comportamento comum: tema, menu, link ativo, animação, cursor
i18n.js              → traduções para inglês (o português é o texto do HTML)
projeto.js           → monta a página de case a partir dos dados
projects-data.js     → conteúdo dos cases (edite aqui)
projects-rascunhos.js→ cases fora do ar, não carregado por nenhuma página
assets/              → imagens
vercel.json          → configuração de deploy
```

## Editar conteúdo
- **Cases:** tudo vem de `projects-data.js`. Cada case tem cabeçalho, resumo, um número
  de destaque e uma lista de seções; cada seção é feita de blocos (`prose`, `cards`,
  `rows`, `figure`, `stats`…). Os tipos de bloco estão em `renderBlock()` de `projeto.js`.
  A cor de cada case vem de `brand`.
- **Home:** os cards de projeto ficam escritos direto no `index.html`, para o site
  funcionar sem JavaScript e ser indexado. Ao criar um case novo, adicione o card lá.
- **Inglês:** acrescente a chave em `i18n.js` e marque o elemento com `data-i18n`.

## Sistema visual
- Roxo `#B173FF` conduz; laranja `#FD853A` chama a ação.
- Espaçamento sempre em múltiplos de 4px.
- Toda cor sai de um token em `:root`; o tema claro só troca os tokens.

## Rodar localmente
```bash
python3 -m http.server 8000   # ou: npx serve .
```
Abra `http://localhost:8000`.

## Subir para o GitHub (primeira vez)
```bash
git init
git add .
git commit -m "Primeiro commit do portfólio"
git branch -M main
git remote add origin git@github.com:HannyaCavalcante/Portfolio_HannyaCavalcante_V1.git
git push -u origin main
```

## Atualizações seguintes
```bash
git add .
git commit -m "Descrição da mudança"
git push
```

## Deploy na Vercel
1. Em [vercel.com](https://vercel.com) → **Add New → Project** → importe o repositório.
2. **Framework Preset:** `Other` · **Build Command:** vazio · **Output Directory:** `./`
3. **Deploy.** A cada `git push`, a Vercel publica a nova versão automaticamente.

## Contato
O botão **Enviar** abre o e-mail do visitante apontando para
`hannyacavalcante@hotmail.com`.
