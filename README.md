<a href="https://dryelleebelin.com"><img src=".github/readme/capa.webp" width="100%" alt="Dryelle Ebelin, Desenvolvedora de Software Pleno. Front-end, back-end e mobile."></a>

<p align="center">Meu portfólio, em português e inglês. Reúne minha trajetória, meus projetos e as tecnologias com que trabalho, em um site que se transforma conforme a rolagem.</p>

<p align="center"><a href="https://dryelleebelin.com"><img src=".github/readme/botao-site.webp" height="40" alt="Ver o site"></a>&nbsp;&nbsp;<a href="https://www.linkedin.com/in/dryelleebelin"><img src=".github/readme/botao-linkedin.webp" height="40" alt="LinkedIn"></a></p>

## O site

<table>
<tr>
<td width="50%"><img src=".github/readme/experiencia.webp" alt="Seção Experiência"><br><b>Experiência:</b> a tela ao lado muda a cada empresa</td>
<td width="50%"><img src=".github/readme/formacao.webp" alt="Seção Formação"><br><b>Formação:</b> estudo e trabalho no mesmo período</td>
</tr>
<tr>
<td width="50%"><img src=".github/readme/habilidades.webp" alt="Seção Habilidades"><br><b>Habilidades:</b> cada camada representa uma área</td>
<td width="50%"><img src=".github/readme/contato.webp" alt="Seção Contato"><br><b>Contato:</b> o formulário é uma frase para completar</td>
</tr>
</table>

## Tecnologias

**Site**<br>
![React 19](https://img.shields.io/badge/React%2019-3a180a?style=flat-square&logo=react&logoColor=f08a4b) ![TypeScript](https://img.shields.io/badge/TypeScript-3a180a?style=flat-square&logo=typescript&logoColor=f08a4b) ![Vite 7](https://img.shields.io/badge/Vite%207-3a180a?style=flat-square&logo=vite&logoColor=f08a4b) ![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS%204-3a180a?style=flat-square&logo=tailwindcss&logoColor=f08a4b) ![WebGL](https://img.shields.io/badge/WebGL-3a180a?style=flat-square&logo=webgl&logoColor=f08a4b) ![Lenis](https://img.shields.io/badge/Lenis-3a180a?style=flat-square) ![Axios](https://img.shields.io/badge/Axios-3a180a?style=flat-square&logo=axios&logoColor=f08a4b)

**API de contato**<br>
![Node.js](https://img.shields.io/badge/Node.js-3a180a?style=flat-square&logo=nodedotjs&logoColor=f08a4b) ![Express 5](https://img.shields.io/badge/Express%205-3a180a?style=flat-square&logo=express&logoColor=f08a4b) ![Resend](https://img.shields.io/badge/Resend-3a180a?style=flat-square&logo=resend&logoColor=f08a4b)

**Publicação e design**<br>
![Vercel](https://img.shields.io/badge/Vercel-3a180a?style=flat-square&logo=vercel&logoColor=f08a4b) ![Render](https://img.shields.io/badge/Render-3a180a?style=flat-square&logo=render&logoColor=f08a4b) ![Figma](https://img.shields.io/badge/Figma-3a180a?style=flat-square&logo=figma&logoColor=f08a4b)

## Como rodar

```bash
git clone https://github.com/dryelleebelin/dryelleebelin-website.git
cd dryelleebelin-website
npm install
npm run dev
```

O site abre em `http://localhost:5173`. É preciso ter o Node.js 20.19 ou mais novo (na versão 22, a partir da 22.12).

| Comando | O que faz |
|---|---|
| `npm run dev` | Abre o site em modo de desenvolvimento |
| `npm run build` | Confere os tipos e gera a versão final |
| `npm run preview` | Abre a versão final na sua máquina |
| `npm run lint` | Procura problemas no código |

### API de contato

O formulário já usa a API publicada no Render, então o site funciona sem este passo. Para rodar a API na sua máquina:

```bash
cd server
npm install
npm run dev
```

Crie o arquivo `server/.env`:

| Variável | Para que serve |
|---|---|
| `RESEND_API_KEY` | Chave da sua conta no Resend |
| `CONTACT_TO_EMAIL` | E-mail que recebe as mensagens |
| `CONTACT_FROM_EMAIL` | Endereço de um domínio verificado no Resend (opcional; sem ele, quem escreve não recebe confirmação) |

A API abre em `http://localhost:3333`. Para o site usá-la, troque a `baseURL` em `src/utils/api.ts`.
