# 📋 Documentação — Clínica Médica Bem Estar (Site Institucional)

---

## 🏫 Informações da Disciplina

| Campo | Informação |
| --- | --- |
| **Instituição** | Instituto Federal do Piauí — IFPI |
| **Disciplina** | Internet e Aplicações Web |
| **Código** | TMCS.2081 |
| **Professor** | Duany Dreyton Bezerra Sousa |
| **Aluno / Desenvolvedor** | Valdeney Sousa |
| **Ano** | 2026 |

---

## 📌 Visão Geral do Projeto

O projeto consiste em um **site institucional completo** para a **Clínica Médica Bem Estar**, desenvolvido inteiramente com as tecnologias base da web: **HTML5**, **CSS3** e **JavaScript puro (Vanilla JS)**, sem o uso de nenhum framework ou biblioteca de terceiros para a lógica principal.

O objetivo é demonstrar, na prática, os conceitos fundamentais de desenvolvimento front-end, incluindo semântica HTML, estilização avançada com CSS e interatividade com JavaScript.

---

## 🗂️ Estrutura de Arquivos

```text
clinicamais/
│
├── clinica.html              ← Arquivo principal (HTML semântico)
├── assets/
│   ├── css/
│   │   └── style.css         ← Estilos externos (CSS3)
│   ├── js/
│   │   └── script.js         ← JavaScript externo (ES6+)
│   └── img/
│       └── logo-bem-estar.png  ← Logo da clínica (gerada por IA)
└── README.md                 ← Documentação do projeto
```

> O código está organizado em arquivos separados: `clinica.html` para a estrutura, `assets/css/style.css` para os estilos e `assets/js/script.js` para os comportamentos interativos.

---

## 🛠️ Tecnologias Utilizadas

### Linguagens

| Tecnologia | Versão | Uso |
| --- | --- | --- |
| **HTML** | HTML5 | Estrutura e semântica da página |
| **CSS** | CSS3 | Estilização, animações e layout responsivo |
| **JavaScript** | ES6+ | Interatividade, animações e manipulação do DOM |

### Recursos Externos (CDN)

| Recurso | Finalidade |
| --- | --- |
| [Google Fonts](https://fonts.google.com) | Tipografias Nunito e Playfair Display |
| [Font Awesome 6.5](https://fontawesome.com) | Biblioteca de ícones vetoriais |
| [Unsplash](https://unsplash.com) | Imagens de alta qualidade para o site |
| [RandomUser API](https://randomuser.me) | Avatares de usuários para depoimentos |
| [ChatGPT (OpenAI)](https://chat.openai.com) | Geração da logo da clínica por inteligência artificial |

---

## 🤖 Logo — Gerada por Inteligência Artificial

A logo da **Clínica Médica Bem Estar** (`assets/img/logo-bem-estar.png`) foi criada utilizando o **ChatGPT (DALL·E / OpenAI)** com o seguinte prompt:

> *"Preciso de uma logo para a clínica Clínica Médica Bem Estar para uso em um site.*
>
> *Requisitos:*
>
> *O nome da clínica deve estar em destaque: Clínica Médica Bem Estar*
> *Incluir um ícone ao lado do nome (relacionado à área da saúde/bem-estar)*
> *Design moderno, limpo e profissional*
> *A logo deve ser entregue com fundo transparente (formato PNG)*
> *Deve funcionar bem para uso digital (site)"*

---

## 📄 HTML — Conceitos e Recursos Implementados

### Estrutura Semântica

- `<!DOCTYPE html>` — declaração correta do tipo de documento HTML5
- Tags semânticas: `<header>`, `<nav>`, `<section>`, `<footer>`
- Hierarquia correta de títulos: `<h1>`, `<h2>`, `<h3>`
- Uso de `<ul>`, `<ol>`, `<li>` para listas de conteúdo
- `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` — tabelas de dados reais (médicos e horários)
- `<form>`, `<input>`, `<select>`, `<textarea>`, `<label>`, `<button>` — formulário de contato completo

### Meta Tags (SEO e Open Graph)

```html
<meta name="description" content="..." />
<meta name="keywords" content="..." />
<meta name="author" content="..." />
<meta name="robots" content="index, follow" />
<meta property="og:title" content="..." />
<meta property="og:description" content="..." />
<meta property="og:type" content="website" />
<meta property="og:image" content="..." />
```

- Meta tags de **SEO** para indexação no Google
- **Open Graph** para compartilhamento em redes sociais
- `viewport` para responsividade em dispositivos móveis

### Acessibilidade

- Atributos `alt` em todas as imagens
- `aria-label` nos botões de redes sociais e flutuantes
- `loading="lazy"` nas imagens secundárias para otimização de carregamento
- `rel="noopener"` em links externos para segurança

### Âncoras e Navegação Interna

- Links com `href="#id"` para rolagem suave entre seções
- Menu com destaque da seção ativa (`class="active"`)

---

## 🎨 CSS — Conceitos e Recursos Implementados

### Variáveis CSS (Custom Properties)

```css
:root {
  --blue-light:  #e3f4fb;
  --blue-main:   #42a5f5;
  --green-main:  #66bb6a;
  --shadow:      0 4px 24px rgba(66,165,245,.15);
  --radius:      14px;
  --transition:  .3s ease;
}
```

Uso de variáveis globais para manter consistência de cores, sombras e transições em todo o projeto.

### Box Model e Reset

- Reset universal com `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }`
- Controle preciso de `padding`, `margin`, `border`, `width` e `height`

### Flexbox

Utilizado extensivamente para alinhamento e distribuição de elementos:

```css
display: flex;
align-items: center;
justify-content: space-between;
flex-wrap: wrap;
gap: 20px;
```

Aplicado em: topbar, navbar, cards, rodapé, depoimentos, botões e listas de contato.

### CSS Grid

Utilizado para layouts de múltiplas colunas:

```css
display: grid;
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
gap: 26px;
```

Aplicado em: grade de serviços, seção sobre, contato e rodapé.

### Responsividade com Media Queries

```css
@media (max-width: 900px) { ... }
@media (max-width: 700px) { ... }
```

- Layout adaptado para tablets e celulares
- Menu hamburger ativado em telas menores
- Colunas colapsam para uma coluna em mobile

### Animações e Transições

#### Keyframes

```css
@keyframes heroIn {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: none; }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(10px); }
}
```

#### Transitions

```css
transition: transform .3s ease, box-shadow .3s ease;
```

Aplicadas em cards, botões, imagens, links e ícones.

### Efeito Parallax

Implementado via CSS `background-attachment: fixed` nas seções intermediárias:

```css
.parallax-bg {
  background-attachment: fixed;
  background-size: cover;
  background-position: center;
}
```

E via JavaScript para o Hero principal:

```js
bg.style.transform = `scale(1.12) translateY(${offset}px)`;
```

### Pseudo-elementos e Pseudo-classes

```css
.service-card::before      { content: ''; }        /* camada de hover gradiente */
.testimonial-card::before  { content: '\201C'; }   /* aspas decorativas */
.footer-col ul li a::before { content: '›'; }
tbody tr:nth-child(even)   { background: var(--blue-light); }
```

### Gradientes

```css
background: linear-gradient(135deg, var(--blue-main), var(--green-main));
```

### Backdrop Filter (efeito vidro fosco)

```css
nav {
  backdrop-filter: blur(12px);
  background: rgba(255,255,255,.97);
}
```

### Scroll Personalizado

```css
::-webkit-scrollbar { width: 7px; }
::-webkit-scrollbar-thumb { background: var(--blue-main); border-radius: 10px; }
```

### Tipografia Responsiva com clamp()

```css
font-size: clamp(2.2rem, 5vw, 3.6rem);
```

---

## ⚡ JavaScript — Conceitos e Recursos Implementados

### Manipulação do DOM

```js
document.getElementById('id')
document.querySelector('.classe')
document.querySelectorAll('.classe')
element.classList.add / remove / toggle
element.style.property = 'valor'
element.innerHTML = '...'
```

### Eventos

```js
window.addEventListener('scroll', () => { ... });
element.onclick = () => { ... };
form.onsubmit = (e) => { e.preventDefault(); ... };
input.onkeydown = (e) => { if (e.key === 'Enter') ... };
```

### Parallax via Scroll

```js
function parallaxHero() {
  const bg = document.getElementById('heroBg');
  const offset = window.scrollY * 0.35;
  bg.style.transform = `scale(1.12) translateY(${offset}px)`;
}
window.addEventListener('scroll', parallaxHero);
```

### Animação de Contadores

```js
function animateCounters() {
  document.querySelectorAll('.stat-number[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const step = target / (1800 / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) clearInterval(timer);
      el.innerHTML = Math.floor(current).toLocaleString('pt-BR') + '...';
    }, 16);
  });
}
```

Os contadores animam de 0 até o valor definido no atributo `data-count`.

### Intersection Observer API

Utilizado em dois contextos:

1. **Disparar contadores** quando a barra de estatísticas entra na tela:

```js
const observer = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !counted) animateCounters();
}, { threshold: 0.4 });
```

1. **Scroll-reveal dos cards** (fade-in ao entrar na viewport):

```js
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });
```

### Buscador Interativo

```js
const searchData = [ { name, icon, desc, section }, ... ];

function performSearch() {
  const q = document.getElementById('mainSearch').value.toLowerCase();
  const results = searchData.filter(d =>
    d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q)
  );
  // renderiza os resultados dinamicamente no DOM
}
```

- Busca em tempo real por texto digitado ou clique nas tags
- Resultados clicáveis que rolam até a seção correspondente

### Navegação Ativa (Active Link)

```js
const sections = ['sobre','servicos','medicos','horarios','depoimentos','contato'];
sections.forEach(id => {
  const el = document.getElementById(id);
  if (el && window.scrollY >= el.offsetTop - 90) current = id;
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.classList.remove('active');
  if (a.getAttribute('href') === '#' + current) a.classList.add('active');
});
```

### Menu Hamburger

```js
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}
```

### Toast de Notificação

```js
function showToast(msg) {
  const t = document.getElementById('toast');
  t.innerHTML = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 4000);
}
```

### Detecção de Dispositivo Móvel

```js
if (/Mobi|Android/i.test(navigator.userAgent)) {
  document.querySelectorAll('.parallax-bg').forEach(el => {
    el.style.backgroundAttachment = 'scroll';
  });
}
```

Desativa o parallax fixo em celulares para compatibilidade.

---

## 📐 Seções da Página

| # | Seção | Descrição |
| --- | --- | --- |
| 1 | **Topbar** | Barra superior com telefone, e-mail e link para agendamento |
| 2 | **Navbar** | Menu fixo com dropdown, busca integrada e hamburger mobile |
| 3 | **Hero** | Banner principal com parallax, chamada para ação e animação de entrada |
| 4 | **Estatísticas** | Barra com contadores animados (pacientes, médicos, anos, satisfação) |
| 5 | **Sobre** | Apresentação da clínica com imagem, lista de diferenciais e badge flutuante |
| 6 | **Serviços** | Grid de 8 cards de especialidades com listas e efeito hover |
| 7 | **Parallax 1** | Banner de chamada com efeito parallax e fundo fotográfico |
| 8 | **Médicos** | Tabela completa com nome, especialidade, CRM, formação e disponibilidade |
| 9 | **Horários** | Tabela de funcionamento por setor e dia da semana |
| 10 | **Depoimentos** | Cards de pacientes com foto, avaliação em estrelas e texto |
| 11 | **Parallax 2** | Banner sobre telemedicina com efeito parallax verde |
| 12 | **Buscador** | Campo de busca com tags rápidas e resultados dinâmicos |
| 13 | **Contato** | Formulário de agendamento + informações + lista de convênios |
| 14 | **Rodapé** | Links, redes sociais, créditos e informações legais |

---

## 🎯 Funcionalidades Interativas

| Funcionalidade | Tecnologia |
| --- | --- |
| Menu hamburger mobile | JS + CSS |
| Navbar com sombra no scroll | JS (evento scroll) |
| Destaque do link ativo no menu | JS (scroll tracking) |
| Parallax no Hero (JS) | JS (transform: translateY) |
| Parallax nas seções intermediárias | CSS (background-attachment: fixed) |
| Contadores animados | JS (setInterval + data-count) |
| Scroll-reveal dos cards | JS (IntersectionObserver) |
| Dropdown de especialidades no menu | CSS (:hover + display) |
| Buscador com resultados em tempo real | JS (filter + DOM) |
| Tags de busca rápida | JS |
| Formulário com toast de confirmação | JS (preventDefault + classList) |
| Botão voltar ao topo | JS + CSS |
| Botão flutuante do WhatsApp | HTML + CSS |
| Scrollbar customizada | CSS (::-webkit-scrollbar) |

---

## 🎨 Paleta de Cores

| Nome | Hex | Uso |
| --- | --- | --- |
| Azul Claro | `#e3f4fb` | Fundos de seção, hover de tabela |
| Azul Médio | `#90caf9` | Bordas, destaques secundários |
| Azul Principal | `#42a5f5` | Botões, ícones, destaques |
| Azul Escuro | `#1565c0` | Navbar, títulos, cabeçalho de tabela |
| Verde Claro | `#e8f5e9` | Fundos de seção alternada |
| Verde Médio | `#a5d6a7` | Elementos de rodapé |
| Verde Principal | `#66bb6a` | Botão primário, ícones de check |
| Verde Escuro | `#2e7d32` | Badges de convênio, parallax 2 |

---

## 🔒 Boas Práticas de Segurança

- `rel="noopener"` em todos os links `target="_blank"` — evita acesso ao `window.opener`
- Inputs com `type` correto (`email`, `tel`, `text`) — validação nativa do browser
- `required` nos campos obrigatórios do formulário
- Sem uso de `eval()` ou injeção direta de HTML a partir de inputs do usuário

---

## 📱 Responsividade

O layout se adapta a três breakpoints:

| Breakpoint | Comportamento |
| --- | --- |
| `> 900px` | Layout completo em múltiplas colunas |
| `≤ 900px` | Colunas About e Contato colapsam para 1 coluna |
| `≤ 700px` | Menu hamburger, seções em coluna única, parallax desativado |

---

## 📚 Referências e Recursos

- [MDN Web Docs — HTML](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
- [MDN Web Docs — CSS](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
- [MDN Web Docs — JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
- [MDN — Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [CSS Tricks — Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [CSS Tricks — Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Font Awesome Icons](https://fontawesome.com/icons)
- [Google Fonts](https://fonts.google.com)

---

## 👨‍💻 Sobre o Desenvolvedor

**Valdeney Sousa**
Estudante de Tecnologia — Instituto Federal do Piauí (IFPI)

- Instagram: [@poderdigital.oficial](https://www.instagram.com/poderdigital.oficial/)
- Facebook: [neysousabr1702](https://www.facebook.com/neysousabr1702)
- YouTube: [@PoderDigital](https://www.youtube.com/@PoderDigital)
- WhatsApp: (86) 99950-4284

---

*Projeto desenvolvido para a disciplina de Internet e Aplicações Web — TMCS.2081 — IFPI, sob orientação do Prof. Duany Dreyton Bezerra Sousa.*
