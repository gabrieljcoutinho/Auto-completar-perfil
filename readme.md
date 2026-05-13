# 🤖 Job Application AutoFill Bot

Script JavaScript para preencher automaticamente formulários de candidatura de emprego no navegador.

## ✨ Como usar

1. Abra a página de candidatura que deseja preencher
2. Pressione `F12` para abrir o DevTools
3. Vá na aba **Console**
4. Cole o conteúdo do arquivo `autofill.js`
5. Pressione `Enter`

## ⚙️ Configuração

Edite a seção `meusDados` no início do arquivo com suas informações reais:

```js
const meusDados = {
  nome: "Seu Nome Completo",
  email: "seu@email.com",
  telefone: "(11) 99999-0000",
  cidade: "Sua Cidade",
  estado: "Seu Estado (Ex: SP)",
  genero: "Masculino", // Opções comuns: "Masculino", "Feminino", "Não Binário", "Prefiro não dizer"
  raca: "Branca",      // Opções comuns: "Branca", "Preta", "Parda", "Amarela", "Indígena", "Prefiro não dizer"
  sexualidade: "Heterossexual", // Opções comuns: "Heterossexual", "Homossexual", "Bissexual", "Pansexual", "Assexual", "Prefiro não dizer"
  // ...
};
```

## 📋 Campos suportados

- Nome completo, primeiro nome e sobrenome
- E-mail e telefone
- Cidade, estado e país
- LinkedIn e portfólio
- Cargo desejado e pretensão salarial
- **Gênero, Raça e Orientação Sexual** (com lógica para preencher dropdowns)
- **Carta de Apresentação** (cover letter)

## 🌐 Compatível com

- Sites com React, Vue.js e Angular
- LinkedIn, Gupy, Catho, Infojobs e formulários genéricos

## 📄 Licença

MIT — fique à vontade para usar, modificar e compartilhar.