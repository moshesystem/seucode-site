# SeuCode Club — site institucional

Primeira versão do site do **SeuCode Club**, o clube de assinatura do SeuCode.
O site é 100% estático (HTML + CSS + JavaScript), sem build e sem dependências —
feito para ser editado à mão e publicado no GitHub Pages, Netlify, Vercel ou
qualquer hospedagem de arquivos.

> **Status:** demonstração funcional. O visual, a navegação e os formulários
> funcionam; o checkout e o login ainda **não** processam pagamentos nem
> autenticam contas reais.

---

## Como visualizar

- **Mais simples:** abra `index.html` no navegador (duplo clique).
- **Recomendado:** use uma extensão como *Live Server* (VS Code) ou qualquer
  servidor estático na pasta. Exemplos:
  - `npx serve .` (se tiver Node.js)
  - `python -m http.server 8080` (se tiver Python)

As fontes vêm do Google Fonts; sem internet, o site usa a fonte do sistema e
continua funcionando normalmente.

---

## Estrutura

```
seucode-site/
├── index.html            Home (hero, recursos, modelos, bônus, planos, FAQ)
├── recursos.html         Detalhes de cada recurso + novidades
├── planos.html           Mensal x anual + tabela comparativa
├── faq.html              Central de ajuda por categoria
├── contato.html          Formulário, e-mail, comunidade e suporte
├── entrar.html           Login (demonstração)
├── criar-conta.html      Checkout (demonstração)
├── obrigado.html         Confirmação da assinatura (demonstração)
├── termos.html           Termos de uso
├── privacidade.html      Política de privacidade (LGPD)
├── seguranca.html        Práticas de segurança
├── 404.html              Página de erro
├── assets/
│   ├── css/
│   │   ├── styles.css    Folha principal (importa os módulos)
│   │   ├── base.css      Cores, tipografia, botões, formulários
│   │   ├── matrix.css    Chuva Matrix sutil de fundo
│   │   ├── layout.css    Topo, navegação, rodapé
│   │   ├── components.css Hero e janela do app
│   │   ├── sections.css  Blocos da home e páginas internas
│   │   ├── pricing.css   Planos, comparação e FAQ
│   │   └── pages.css     Contato, login, checkout, legal, 404
│   ├── js/
│   │   ├── layout.js     Links do menu/rodapé, e-mail e textos globais
│   │   └── app.js        Menu, preços, checkout, formulários, animações
│   └── img/
│       ├── code-logo.png  Ícone oficial (topo, rodapé, favicon)
│       └── og-card.png    Cartão 1200×630 para compartilhamento
├── .nojekyll             Necessário para o GitHub Pages não ignorar arquivos
└── README.md
```

---

## O que editar primeiro

### 1. Links, e-mail e menu

Tudo o que aparece no topo e no rodapé de **todas** as páginas está em
`assets/js/layout.js`, no objeto `SITE`:

```js
var SITE = {
  name: "SeuCode",
  email: "contato@seucode.ai",
  nav: [ ... ],
  loginHref: "entrar.html",
  cta: { label: "Assinar agora", href: "criar-conta.html?plano=anual" }
};
```

Troque o e-mail e os links ali e o site inteiro é atualizado. Para adicionar
redes sociais, crie uma nova coluna no rodapé nesse mesmo arquivo.

### 2. Cores e identidade

As cores foram extraídas da logomarca oficial (`code-logo.png`) e ficam em
`assets/css/base.css`:

| Token | Cor | Origem |
|---|---|---|
| `--bg` | `#07130d` | verde profundo do fundo |
| `--brand` | `#15694c` | verde do elo da logomarca |
| `--brand-2` | `#6fd598` | verde claro de apoio |
| `--sky` | `#8fe3ae` | verde-menta dos realces |
| `--ice` | `#a8ecc0` | menta clara dos ícones e links |
| `--yellow` | `#ffde59` | amarelo da nuvem (CTAs e destaques) |
| `--paper` | `#d7f5e1` | branco esverdeado do texto |

Para outro esquema, altere os tokens no `:root`. O restante do CSS herda.
Os botões principais usam o amarelo da nuvem; o verde fica para ícones,
bordas e estados.

### 3. Preços

Os valores aparecem em dois lugares:

- **Home:** texto inicial em `index.html` (seção `#planos`) + lógica de
  alternância em `assets/js/app.js`, objeto `PLANS`.
- **Página de planos:** valores escritos diretamente em `planos.html`
  (dois cartões + tabela comparativa).

Se mudar o preço, atualize os dois arquivos e a tabela. O checkout lê o plano
pela URL (`?plano=mensal` ou `?plano=anual`) e mostra o resumo em
`criar-conta.html`; os valores do resumo também vêm de `PLANS` no `app.js`.

### 4. Textos das páginas

O conteúdo fica no próprio HTML, em português, sem templates. Cada seção está
comentada (`<!-- Hero -->`, `<!-- Planos -->` etc.). É seguro editar direto.

### 5. Logomarca

A logo atual é `assets/img/code-logo.png` — o ícone oficial do SeuCode
(nuvem amarela + elo verde, com cantos transparentes). Ela é usada no topo,
no rodapé, nas telas de login/checkout, no avatar do chat e como favicon.

Se trocar por outra, mantenha o nome `code-logo.png` para não quebrar as
referências — ou atualize `layout.js`, o favicon e as meta tags `og:image`.
Use um PNG quadrado de pelo menos 256×256.

O cartão de compartilhamento (1200×630) é `assets/img/og-card.png`, usado nas
metas `og:image`/`twitter:image`. Se mudar a logo ou os preços, vale regerar
esse PNG para manter as prévias de link atualizadas.

A chuva Matrix fica em `assets/css/matrix.css` (camada visual) e no fim de
`assets/js/layout.js` (canvas). Ela respeita `prefers-reduced-motion` e pode
ser desligada removendo a chamada `startMatrixRain()`.

---

## Funcionalidades já implementadas

- Menu responsivo com estado ativo e fechamento por `Esc`/clique fora.
- Alternância **mensal/anual** com atualização de preço, CTA e economia.
- Checkout de demonstração com seleção de plano, resumo dinâmico, renovação
  calculada, métodos de pagamento (Pix/cartão/boleto) e campos de cartão
  condicionais.
- Página de confirmação lendo `?plano=` e `?nome=` da URL.
- Formulários de contato, newsletter e login com validação e mensagens.
- FAQ com `<details>` acessível, sem JavaScript obrigatório.
- Animações de entrada com respeito a `prefers-reduced-motion`.
- Layout responsivo (mobile, tablet e desktop), foco visível e link de pular
  para o conteúdo.
- SEO básico: títulos, descrições, Open Graph e favicon.

### O que é demonstrativo

- **Pagamento:** nenhum dado é enviado; nada é cobrado.
- **Login:** não autentica; mostra um aviso.
- **Contato/newsletter:** validam e mostram confirmação, mas não enviam e-mail.
- **Download do app:** não entrega arquivo.

---

## Próximos passos sugeridos

1. **Conectar pagamento** (Stripe, Mercado Pago ou Asaas) no lugar do submit do
   checkout em `app.js`, criando uma sessão de checkout no backend.
2. **Conectar autenticação** (Supabase, Auth.js, Clerk etc.) na página `entrar`.
3. **Formulário real** de contato/newsletter (Formspree, Resend, Buttondown...).
4. **Entrega do download** e do convite da comunidade após o pagamento.
5. **Revisar os textos legais** (Termos, Privacidade e Segurança) com apoio
   jurídico, incluindo CNPJ, foro e prazos reais.
6. **Trocar o e-mail** `contato@seucode.ai` pelo endereço oficial, se for outro.
7. **Adicionar links sociais** reais no rodapé.
8. **Open Graph absoluto:** em produção, troque `assets/img/og-card.png` por
   `https://seudominio.com/assets/img/og-card.png` nas metas `og:image` e
   `twitter:image`.
9. **Analytics** (Plausible, Umami ou GA4) e página de status, se necessário.
10. **Sitemap e robots.txt** depois de definir o domínio.

---

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `seucode-site`).
2. Envie **o conteúdo desta pasta** para a raiz do repositório:
   ```bash
   git init
   git add .
   git commit -m "feat: primeira versão do site do SeuCode Club"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/seucode-site.git
   git push -u origin main
   ```
   > Se o Git ainda não estiver instalado, dá para subir os arquivos pela
   > interface web do GitHub (*Add file → Upload files*).
3. No repositório: **Settings → Pages → Build and deployment**.
   - Source: *Deploy from a branch*
   - Branch: `main` / pasta `/ (root)`
4. O site ficará em `https://SEU-USUARIO.github.io/seucode-site/`.
   Todos os links são relativos, então funcionam nesse subdiretório.
5. Para domínio próprio, configure em **Custom domain** e crie o arquivo `CNAME`
   com o domínio.

O arquivo `.nojekyll` já está incluído para evitar que o GitHub Pages processe
as pastas com Jekyll.

---

## Acessibilidade e desempenho

- HTML semântico, `aria-label` nos controles, `role="status"` nas mensagens.
- Contraste pensado para texto sobre fundo escuro.
- Sem bibliotecas de terceiros (apenas Google Fonts, que pode ser removido).
- Sem imagens pesadas: a interface é construída em CSS.

Checklist rápido antes de publicar:

- [ ] Testar no Chrome, Firefox e Safari (desktop e mobile).
- [ ] Navegar só com teclado (Tab/Shift+Tab) em todas as páginas.
- [ ] Conferir todos os links do rodapé e do menu.
- [ ] Revisar textos legais e dados da empresa.
- [ ] Definir o e-mail e os canais oficiais.
- [ ] Integrar pagamento/autenticação antes de divulgar como assinatura real.

---

## Créditos

Identidade visual baseada na logomarca `code` do SeuCode. Fontes: Sora, Inter e
JetBrains Mono (Google Fonts). Ícones desenhados em SVG inline, sem dependências.
