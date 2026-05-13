// ===== SEUS DADOS - edite aqui =====
const meusDados = {
  nome: "João da Silva",
  primeiroNome: "João",
  sobrenome: "da Silva",
  email: "joao.silva@email.com",
  telefone: "(11) 99999-0000",
  cidade: "São Paulo", // Definido como "São Paulo"
  estado: "SP",       // Definido como "SP"
  pais: "Brasil",
  linkedin: "https://www.linkedin.com/in/joao-da-silva/",
  portfolio: "https://joaosilva.vercel.app/",
  cargo: "Desenvolvedor Frontend",
  salario: "3000",

  // Novos campos adicionados
  genero: "Masculino", // Opções comuns: "Masculino", "Feminino", "Não Binário", "Prefiro não dizer"
  raca: "Branca",      // Opções comuns: "Branca", "Preta", "Parda", "Amarela", "Indígena", "Prefiro não dizer"
  sexualidade: "Heterossexual", // Opções comuns: "Heterossexual", "Homossexual", "Bissexual", "Pansexual", "Assexual", "Prefiro não dizer"

  // ===== CARTA DE APRESENTAÇÃO =====
  cartaDeApresentacao: `Olá!
Meu nome é João da Silva, sou estudante de Ciência da Computação e estou em busca da minha primeira oportunidade prática como estagiário de Front-End. Sou focado no ecossistema JavaScript e especialista em garantir fidelidade visual absoluta (o famoso Pixel-Perfect) em interfaces modernas.

Minha base técnica vem de estudos intensos na área, com certificações em HTML5, CSS3, JavaScript e React. Gosto de entregar código limpo, organizado e sempre focado em performance. Atualmente, trabalho em projetos pessoais onde desenvolvo aplicações robustas usando React e TypeScript.

Nesses projetos, foquei em:
• Componentização e Performance: Desenvolvimento de SPAs com foco em reutilização de código.
• Interfaces Dinâmicas: Implementação de animações complexas em CSS para representar dados em tempo real.
• Boas Práticas: Código limpo, acessibilidade e responsividade em todos os projetos.

Sou proativo, trabalho bem com metodologias ágeis (Scrum/Kanban) e estou muito motivado para somar com a equipe e acelerar meu desenvolvimento técnico.

Você pode conferir meus projetos e entrar em contato por aqui:
• LinkedIn: linkedin.com/in/joao-da-silva/
• GitHub: github.com/joaodasilva
• WhatsApp: (11) 99999-0000

Obrigado pela atenção e espero que possamos conversar em breve!
Abraços,
João da Silva
`,
};

// ===== MAPEAMENTO DE CAMPOS =====
const mapeamento = [
  { palavras: ["name", "nome", "full_name", "fullname", "full-name"],                         valor: meusDados.nome },
  { palavras: ["first_name", "firstname", "primeiro", "first-name"],                          valor: meusDados.primeiroNome },
  { palavras: ["last_name", "lastname", "sobrenome", "last-name"],                            valor: meusDados.sobrenome },
  { palavras: ["email", "e-mail", "mail"],                                                    valor: meusDados.email },
  { palavras: ["phone", "telefone", "celular", "mobile", "tel"],                              valor: meusDados.telefone },
  { palavras: ["city", "cidade", "municipio"],                                                valor: meusDados.cidade },
  { palavras: ["state", "estado", "uf"],                                                      valor: meusDados.estado },
  { palavras: ["country", "pais", "país"],                                                    valor: meusDados.pais },
  { palavras: ["linkedin"],                                                                   valor: meusDados.linkedin },
  { palavras: ["portfolio", "website", "site"],                                               valor: meusDados.portfolio },
  { palavras: ["cargo", "position", "role", "titulo", "title"],                               valor: meusDados.cargo },
  { palavras: ["salary", "salario", "salário", "pretensao"],                                  valor: meusDados.salario },

  // Novos campos de Gênero, Raça e Sexualidade
  {
    palavras: ["genero", "gender", "sexo", "sex"],
    valor: meusDados.genero
  },
  {
    palavras: ["raca", "cor", "etnia", "race", "ethnicity"],
    valor: meusDados.raca
  },
  {
    palavras: ["sexualidade", "orientacao_sexual", "orientacao", "sexual_orientation", "orientation"],
    valor: meusDados.sexualidade
  },

  // Carta de Apresentação — palavras-chave mais comuns nos formulários
  {
    palavras: [
      "cover", "carta", "letter", "cover_letter", "coverletter",
      "apresentacao", "apresentação", "motivacao", "motivação",
      "motivation", "about", "sobre", "message", "mensagem",
      "summary", "resumo", "descricao", "descrição", "description",
      "why", "porque", "interest", "interesse", "objective", "objetivo"
    ],
    valor: meusDados.cartaDeApresentacao
  },
];

// ===== FUNÇÃO PRINCIPAL =====
function preencherFormulario() {
  const campos = document.querySelectorAll("input, textarea, select");
  let preenchidos = 0;

  campos.forEach((campo) => {
    const identificadores = [
      campo.name,
      campo.id,
      campo.placeholder,
      campo.getAttribute("aria-label"),
      campo.getAttribute("data-field"),
      campo.getAttribute("autocomplete"),
      campo.getAttribute("data-testid"),
      campo.getAttribute("data-cy"),
      campo.className
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    for (const regra of mapeamento) {
      const achou = regra.palavras.some((palavra) =>
        identificadores.includes(palavra)
      );

      if (achou) {
        // Lógica para preencher selects (dropdowns)
        if (campo.tagName === 'SELECT') {
          const valorParaPreencher = regra.valor;
          let opcaoEncontrada = false;
          for (let i = 0; i < campo.options.length; i++) {
            const optionText = campo.options[i].text.toLowerCase();
            const optionValue = campo.options[i].value.toLowerCase();

            // Tenta encontrar o valor exato ou uma parte dele
            if (optionText === valorParaPreencher.toLowerCase() ||
                optionValue === valorParaPreencher.toLowerCase() ||
                optionText.includes(valorParaPreencher.toLowerCase()) ||
                optionValue.includes(valorParaPreencher.toLowerCase())) {
              campo.value = campo.options[i].value;
              opcaoEncontrada = true;
              break;
            }
          }
          if (opcaoEncontrada) {
            preenchidos++;
            console.log(`✏️ Preenchido SELECT: [${campo.name || campo.id || campo.placeholder}] → "${valorParaPreencher}"`);
            // Dispara eventos para garantir que o site reconheça a mudança
            campo.dispatchEvent(new Event("input",  { bubbles: true }));
            campo.dispatchEvent(new Event("change", { bubbles: true }));
            campo.dispatchEvent(new Event("blur",   { bubbles: true }));
          }
        } else {
          // Preenche inputs e textareas
          preencherCampo(campo, regra.valor);
          preenchidos++;
        }
        break;
      }
    }
  });

  console.log(`✅ Bot finalizado! ${preenchidos} campo(s) preenchido(s).`);
}

// ===== FUNÇÃO QUE PREENCHE UM CAMPO (compatível com React/Vue/Angular) =====
function preencherCampo(elemento, valor) {
  const tipo = elemento.type?.toLowerCase();

  if (["submit", "button", "reset", "file", "checkbox", "radio", "hidden"].includes(tipo)) return;

  elemento.focus();

  const proto = elemento instanceof HTMLTextAreaElement
    ? window.HTMLTextAreaElement.prototype
    : window.HTMLInputElement.prototype;

  const nativeSetter = Object.getOwnPropertyDescriptor(proto, "value")?.set;

  if (nativeSetter) {
    nativeSetter.call(elemento, valor);
  } else {
    elemento.value = valor;
  }

  elemento.dispatchEvent(new Event("input",  { bubbles: true }));
  elemento.dispatchEvent(new Event("change", { bubbles: true }));
  elemento.dispatchEvent(new Event("blur",   { bubbles: true }));

  console.log(`✏️ Preenchido: [${elemento.name || elemento.id || elemento.placeholder}] → "${valor.substring(0, 40)}..."`);
}

// ===== EXECUTA =====
preencherFormulario();