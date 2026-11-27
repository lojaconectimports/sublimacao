# Site de Sublimação — catálogo + simulador 3D

Site estático (sem banco de dados), feito para abrir no celular, publicado de graça no **GitHub Pages**.

## O que tem
- **Catálogo** com busca, filtros por categoria e preço por faixa de quantidade (ex.: 1 un R$35, 10+ R$30).
- **Simulador 3D**: o cliente envia uma foto e vê ela numa caneca que gira com o dedo (a foto não sai do celular dele).
- **Orçamento**: o cliente monta a lista e envia tudo pronto no seu **WhatsApp**.
- **Portfólio** dos trabalhos já feitos, **como funciona**, e pode ser **instalado como app** no celular.

## Como editar (sem programar)
Tudo fica em **`js/config.js`**:
| O quê | Onde |
|---|---|
| Nome da marca, slogan, cidade, prazo | topo do arquivo |
| Seu WhatsApp | `whatsapp: "55DDDNUMERO"` (só números) |
| Instagram | `instagram: "seuperfil"` |
| Preços | `precos: [ { min: 1, preco: 35 }, { min: 10, preco: 30 } ]` |
| Produto novo | copie um bloco `{ ... }` e mude os dados |

### Trocar as fotos
1. Salve a foto do produto em `img/produtos/` (ex.: `caneca-branca.jpg`, quadrada, até ~300 KB).
2. No `config.js`, troque `img: "img/produtos/caneca-branca.svg"` por `img: "img/produtos/caneca-branca.jpg"`.
3. Trabalhos prontos vão em `img/portfolio/` e na lista `portfolio`.

> Dica: diminua as fotos antes (ex.: squoosh.app) — o site fica rápido no 4G.

## Publicar no GitHub Pages
1. Crie uma conta em github.com e um repositório **público** (ex.: `sublimacao`).
2. Envie esta pasta para ele (pelo site: *Add file → Upload files*, arrastando tudo; ou pelo `git push`).
3. No repositório: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**.
4. Em 1–2 minutos o site fica em `https://SEU-USUARIO.github.io/sublimacao/`.

Para atualizar preços depois: edite `js/config.js` direto no GitHub (ícone de lápis) e salve — o site atualiza sozinho.

## Testar no computador
```powershell
python -m http.server 8000
```
e abra http://localhost:8000
