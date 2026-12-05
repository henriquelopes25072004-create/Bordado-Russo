/* =====================================================================
   VIVENDO DE BORDADO RUSSO — ARQUIVO ÚNICO DE CONFIGURAÇÃO
   ---------------------------------------------------------------------
   Edite SOMENTE este arquivo para trocar textos, preços, imagens,
   links de checkout, dados da instrutora, depoimentos e políticas.

   MODOS
   - "rascunho"  → mostra TODAS as seções, com marcações dos campos
                   pendentes (use para revisar e preencher).
   - "publicado" → esconde automaticamente tudo o que ainda não foi
                   comprovado/produzido (instrutora sem dados, planos
                   sem materiais prontos, depoimentos não autorizados,
                   perguntas com informação faltando etc.).
   Dica: acrescente ?publicado na URL para pré-visualizar a versão
   pública sem alterar este arquivo (ou ?rascunho para o inverso).

   CAMPOS {{chave}}: textos com {{...}} puxam valores deste arquivo.
   Se o valor estiver vazio, o trecho fica marcado no rascunho e é
   ocultado na versão publicada.
   ===================================================================== */

/* Atalho para imagens: gera a versão grande e a versão leve (-sm). */
function FOTO(nome, alt, ilustrativa) {
  return {
    src: "assets/img/" + nome + ".jpg",
    sm: "assets/img/" + nome + "-sm.jpg",
    alt: alt || "",
    ilustrativa: ilustrativa !== false, // true = exibe o aviso "Imagem ilustrativa"
  };
}

window.SITE = {
  modo: "publicado", // "rascunho" | "publicado"

  /* ------------------------------------------------------------------ */
  produto: {
    nome: "Vivendo de Bordado Russo",
    complemento: "Punch Needle",
    tecnica: "Bordado Russo",
  },

  seo: {
    titulo: "Vivendo de Bordado Russo | Aprenda Punch Needle do Zero",
    descricao:
      "Descubra a técnica do Bordado Russo e aprenda a criar flores, quadros e peças decorativas em alto-relevo com orientações passo a passo.",
    urlCanonica: "", // ex.: "https://www.seudominio.com.br/"
    imagemCompartilhamento: "assets/img/hero-artesa.jpg",
    idioma: "pt-BR",
  },

  /* ---------- DADOS REAIS (preencha — nada aqui é inventado) -------- */
  responsavel: {
    nome: "", // nome completo ou razão social de quem vende
    documento: "", // CPF ou CNPJ, se desejar exibir
    endereco: "", // opcional
  },
  suporte: {
    email: "", // ex.: "contato@seudominio.com.br"
    whatsapp: "", // opcional, ex.: "5511999999999" (apenas se o atendimento for real)
    horario: "", // ex.: "segunda a sexta, das 9h às 18h"
  },
  plataforma: {
    nome: "", // ex.: "Hotmart", "Kiwify", "Eduzz"...
    formaAcesso: "", // ex.: "por e-mail, com login e senha para a área de membros"
    prazoLiberacao: "", // ex.: "logo após a aprovação do pagamento" (cartão/Pix)
    prazoAcesso: "", // ex.: "12 meses" ou "vitalício" (somente se configurado)
  },
  pagamento: {
    metodos: "", // ex.: "cartão de crédito, Pix e boleto"
    parcelamento: "", // ex.: "em até 5x no cartão" (opcional)
  },
  garantia: {
    diasArrependimento: 7, // prazo legal (art. 49 do CDC)
    comoSolicitar: "", // ex.: "pela própria plataforma de compra ou pelo e-mail de suporte"
    prazoEstorno: "", // ex.: "o estorno segue os prazos da operadora do cartão / Pix"
    garantiaAdicional: "", // deixe vazio se não houver garantia além da legal
  },
  politicas: {
    usoComercialMoldes: "", // ex.: "Os moldes podem ser usados para produzir peças para venda, mas não podem ser revendidos ou compartilhados."
    dataAtualizacao: "", // ex.: "25/11/2026"
  },

  /* Meta Pixel — só é carregado após o consentimento do visitante */
  metaPixel: {
    id: "1018255581167680",
    exigirConsentimento: false,
  },

  /* ================================================================== */
  /* 1. PRIMEIRA DOBRA                                                   */
  /* ================================================================== */
  hero: {
    selo: "Descubra uma nova forma de criar decorações incríveis",
    // Use [[rosa]]...[[/rosa]] e [[vinho]]...[[/vinho]] para destacar trechos.
    titulo:
      "Domine o Bordado Russo, Transforme Fios e Tecidos em Peças de [[rosa]]Alto Valor[[/rosa]] e Lucre [[vinho]]Sem Sair de Casa![[/vinho]]",
    subtitulo:
      "Descubra como dominar essa arte do zero e criar peças com acabamento de luxo usando poucas ferramentas.",
    subtitulo2:
      "Aprenda a técnica Punch Needle e explore a possibilidade de criar suas próprias peças para decorar, presentear ou oferecer para vender.",
    selos: [
      "Passo a passo para iniciantes",
      "Flores e texturas em alto-relevo",
      "Aprenda no conforto de casa",
    ],
    imagem: FOTO("hero-artesa", "Artesã de Bordado Russo segurando bastidor floral em tons rosados", false),
    imagemDetalhe: FOTO("hero-detail", "Detalhe das laçadas em alto-relevo de uma flor em Bordado Russo"),
    cartaoFlutuante: "Texturas macias em alto-relevo",
    botao: "Quero aprender Bordado Russo",
    microcopy: "Descubra como começar sua jornada criativa.",
  },

  /* 2. FAIXA DE BENEFÍCIOS */
  beneficios: [
    { icone: "flor", texto: "Aprenda uma técnica encantadora" },
    { icone: "novelo", texto: "Crie texturas em alto-relevo" },
    { icone: "casa", texto: "Decore sua casa" },
    { icone: "moedas", texto: "Explore possibilidades de renda extra" },
  ],

  /* 3. GALERIA */
  galeria: {
    titulo: "Peças que Encantam em [[rosa]]Cada Detalhe![[/rosa]] 🌸",
    subtitulo:
      "Explore a beleza do Bordado Russo em flores, texturas e decorações cheias de personalidade.",
    // ensinadoNoCurso: true → mostra o selo "Você aprenderá" (use SOMENTE
    // para modelos que realmente estão no treinamento).
    itens: [
      { titulo: "Quadros com flores em relevo", imagem: FOTO("gal-quadro-flores", "Quadro em bastidor com flores em alto-relevo"), ensinadoNoCurso: false },
      { titulo: "Quadros botânicos", imagem: FOTO("gal-botanico", "Quadro botânico com folhagens em Punch Needle"), ensinadoNoCurso: false },
      { titulo: "Almofadas texturizadas", imagem: FOTO("gal-almofada", "Almofada de linho com aplicação floral em Punch Needle"), ensinadoNoCurso: false },
      { titulo: "Flores e folhagens", imagem: FOTO("gal-flores-folhagens", "Flores e folhas avulsas bordadas em Punch Needle"), ensinadoNoCurso: false },
      { titulo: "Peças personalizadas", imagem: FOTO("gal-personalizada", "Bastidor personalizado com guirlanda de flores"), ensinadoNoCurso: false },
      { titulo: "Bastidores decorativos", imagem: FOTO("gal-bastidores", "Conjunto de bastidores decorativos na parede"), ensinadoNoCurso: false },
      { titulo: "Presentes artesanais", imagem: FOTO("gal-presente", "Bastidor bordado dentro de caixa de presente"), ensinadoNoCurso: false },
      { titulo: "Composições para ambientes", imagem: FOTO("gal-ambiente", "Parede decorada com composição de peças em Punch Needle"), ensinadoNoCurso: false },
    ],
  },

  /* 4. SEU ATELIÊ EM CASA */
  atelie: {
    eyebrow: "Seu Ateliê em Casa 🌸",
    titulo:
      "Transforme um Cantinho da Sua Casa em um [[vinho]]Ateliê de Bordado Russo![[/vinho]]",
    paragrafos: [
      "Imagine criar peças lindas com suas próprias mãos, escolhendo cores, desenhos e texturas para dar vida a cada projeto.",
      "Com o Bordado Russo, você pode desenvolver quadros decorativos, flores em relevo e aplicações personalizadas que tornam cada criação especial.",
      "O que começa como uma atividade criativa também pode abrir espaço para explorar novas oportunidades.",
    ],
    destaque: "Uma nova habilidade pode transformar a maneira como você cria, decora e presenteia.",
    imagem: FOTO("atelie-artesa", "Artesã bordando com agulha de Punch Needle em um cantinho aconchegante"),
    botao: "Quero começar meu ateliê",
  },

  /* 4.1 NOVO CARROSSEL: ATELIÊ EM DETALHES */
  mosaicoAtelie: {
    eyebrow: "",
    titulo: "O Orgulho de Criar com as [[rosa]]Próprias Mãos![[/rosa]] 🌸",
    subtitulo: "Veja pessoas exibindo seus lindos bordados!",
    itens: [
      { imagem: FOTO("carrossel-atelie-1", "Artesã de Bordado Russo bordando com agulha de Punch Needle", false) },
      { imagem: FOTO("carrossel-atelie-2", "Peça de Bordado Russo em bastidor decorativo com flores rosadas", false) },
      { imagem: FOTO("carrossel-atelie-3", "Artesã com bastidor de flores em alto-relevo no ateliê", false) },
      { imagem: FOTO("carrossel-atelie-4", "Trabalho detalhado de Punch Needle com laçadas e fios em tons suaves", false) },
      { imagem: FOTO("carrossel-atelie-5", "Cantinho do ateliê com bastidores bordados e novelos de lã", false) },
      { imagem: FOTO("carrossel-atelie-6", "Composição floral bordada com textura macia e relevo marcante", false) },
      { imagem: FOTO("carrossel-atelie-7", "Artesã compondo nova peça de decoração artesanal", false) },
      { imagem: FOTO("carrossel-atelie-8", "Bastidor floral com acabamento delicado em Punch Needle", false) },
    ],
  },

  /* 5. COMO FUNCIONA A TÉCNICA */
  etapas: {
    titulo: "Do primeiro ponto à sua [[rosa]]primeira peça decorativa![[/rosa]]",
    itens: [
      { titulo: "Escolha dos materiais", texto: "Conheça a agulha de Punch Needle, os fios, o tecido adequado e os acessórios essenciais.", imagem: FOTO("etapa-materiais", "Agulhas de Punch Needle, novelos, tecido e bastidor") },
      { titulo: "Primeiros pontos", texto: "Aprenda a preparar o tecido e fazer os movimentos básicos da técnica.", imagem: FOTO("etapa-pontos", "Mãos fazendo os primeiros pontos com a agulha de Punch Needle") },
      { titulo: "Flores e texturas", texto: "Descubra como preencher desenhos, combinar cores e desenvolver efeitos em relevo.", imagem: FOTO("etapa-texturas", "Flor sendo preenchida com laçadas em relevo") },
      { titulo: "Peça finalizada", texto: "Aprenda a finalizar seu trabalho e preparar uma peça para decorar, presentear ou fotografar.", imagem: FOTO("etapa-finalizada", "Quadro floral em Punch Needle finalizado") },
    ],
    // Vídeo demonstrativo com mãos reais (opcional). tipo: "youtube" | "mp4"
    video: { tipo: "", url: "", capa: "" },
  },

  /* 6. ANTES E DEPOIS */
  antesDepois: {
    titulo: "Olha a transformação que acontece com [[rosa]]alguns fios e criatividade![[/rosa]]",
    // Marque true quando trocar pelas fotos REAIS de um mesmo projeto.
    // Enquanto for false, a seção não aparece na versão publicada.
    fotosReais: false,
    itens: [
      { rotulo: "Antes", legenda: "Os materiais e o desenho marcado no tecido", imagem: FOTO("antes-depois-1-materiais", "Bastidor com desenho marcado, fios e agulha") },
      { rotulo: "Durante", legenda: "A técnica sendo executada, ponto a ponto", imagem: FOTO("antes-depois-2-processo", "Bordado Russo sendo preenchido com a agulha") },
      { rotulo: "Depois", legenda: "A peça pronta, macia e cheia de relevo", imagem: FOTO("antes-depois-3-final", "Peça de Bordado Russo finalizada") },
    ],
    frase: "Cada projeto começa com um primeiro ponto. Com prática e orientação, você pode desenvolver suas próprias criações.",
    botao: "Quero aprender essa técnica",
  },

  /* 6.1 MENSAGENS REAIS DE ALUNAS NO WHATSAPP */
  mensagensAlunas: {
    titulo: "Veja o que nossas alunas estão [[rosa]]compartilhando[[/rosa]]",
    subtitulo: "Mensagens reais de pessoas encantadas com o Bordado Russo.",
    itens: [
      {
        imagem: {
          src: "assets/img/whats-depoimento-1.png",
          alt: "Mensagem de WhatsApp de aluna compartilhando sua experiência com o Bordado Russo"
        }
      },
      {
        imagem: {
          src: "assets/img/whats-depoimento-2.png",
          alt: "Mensagem de WhatsApp de aluna mostrando sua evolução e alegria com o bordado"
        }
      },
      {
        imagem: {
          src: "assets/img/whats-depoimento-3.png",
          alt: "Mensagem de WhatsApp de aluna elogiando as aulas e o aprendizado"
        }
      },
      {
        imagem: {
          src: "assets/img/whats-depoimento-4.png",
          alt: "Mensagem de WhatsApp de aluna celebrando sua primeira peça finalizada"
        }
      }
    ]
  },

  /* 7. INSTRUTORA — não invente dados. A seção só é publicada quando
        nome, foto, história e autorização estiverem preenchidos. */
  instrutora: {
    titulo: "Conheça quem vai te ensinar essa [[rosa]]arte encantadora[[/rosa]]",
    autorizado: false, // true quando a instrutora aprovar textos e fotos
    nome: "",
    foto: null, // ex.: { src: "assets/img/instrutora.jpg", sm: "", alt: "Foto de ...", ilustrativa: false }
    historia: [
      // "Parágrafo 1 da história real com a técnica...",
    ],
    experiencia: [
      // Somente fatos comprováveis, ex.: "Bordadeira desde 20XX", "Peças vendidas em feiras de ..."
    ],
    fotosPecas: [
      // { src: "assets/img/peca-instrutora-1.jpg", sm: "", alt: "Peça criada por ...", ilustrativa: false },
    ],
    mensagem: "", // recado pessoal para iniciantes
    instagram: "", // ex.: "@perfil"
  },

  /* 8. MÓDULOS — produzido: true apenas para aulas já gravadas/prontas */
  modulos: {
    eyebrow: "O que você vai aprender",
    titulo: "Aprenda Bordado Russo [[vinho]]do Zero![[/vinho]] 🧶",
    subtitulo: "Dos primeiros pontos às suas próprias peças decorativas.",
    itens: [
      { icone: "livro", titulo: "Conhecendo o Bordado Russo", aulas: ["Introdução ao Punch Needle", "Ferramentas e materiais", "Tipos de fios e tecidos", "Preparação do espaço"], produzido: false },
      { icone: "agulha", titulo: "Primeiros pontos", aulas: ["Como preparar a agulha", "Tensionamento do tecido", "Movimentos básicos", "Como corrigir erros comuns"], produzido: false },
      { icone: "flor", titulo: "Flores e relevos", aulas: ["Flores para iniciantes", "Folhas e desenhos botânicos", "Combinações de cores", "Criação de texturas"], produzido: false },
      { icone: "bastidor", titulo: "Projetos decorativos", aulas: ["Quadros em bastidor", "Composições florais", "Aplicações em decoração", "Personalização de projetos"], produzido: false },
      { icone: "tesoura", titulo: "Acabamento", aulas: ["Finalização das peças", "Cuidados com os materiais", "Apresentação dos projetos"], produzido: false },
      { icone: "camera", titulo: "Possibilidades de venda", aulas: ["Fotografia de peças", "Cálculo de custos", "Precificação básica", "Divulgação no Instagram e WhatsApp"], produzido: false },
    ],
  },

  /* 9. BÔNUS — sem valores fictícios. planos: em quais planos está incluso */
  bonus: {
    titulo: "Seu aprendizado pode ir [[rosa]]muito além das aulas![[/rosa]]",
    subtitulo: "Materiais complementares organizados para apoiar cada etapa da sua jornada criativa.",
    itens: [
      {
        titulo: "30 Moldes para Punch Needle",
        descricao: "Coleção de desenhos originais para imprimir e utilizar nos projetos.",
        imagem: {
          src: "assets/img/bonus-livro-1.png",
          sm: "assets/img/bonus-livro-1-sm.png",
          alt: "Capa do livro 30 Moldes para Punch Needle - Catálogo de Bordado Decorativo"
        },
        capa: "vinho",
        icone: "flor",
        planos: ["completo"],
        pronto: true
      },
      {
        titulo: "Guia de Materiais para Iniciantes",
        descricao: "Orientações sobre ferramentas, tecidos e fios compatíveis.",
        imagem: {
          src: "assets/img/bonus-livro-2.png",
          sm: "assets/img/bonus-livro-2-sm.png",
          alt: "Capa do livro Guia de Materiais para Iniciantes"
        },
        capa: "rosa",
        icone: "novelo",
        planos: ["essencial", "completo"],
        pronto: true
      },
      {
        titulo: "Calculadora de Precificação",
        descricao: "Planilha para organizar os custos e ajudar a definir preços de peças artesanais.",
        imagem: {
          src: "assets/img/bonus-livro-3.png",
          sm: "assets/img/bonus-livro-3-sm.png",
          alt: "Capa do livro Calculadora de Precificação Artesanal"
        },
        capa: "lavanda",
        icone: "calculadora",
        planos: ["completo"],
        pronto: true
      },
      {
        titulo: "Guia para Divulgar suas Criações",
        descricao: "Dicas para fotografar, apresentar e divulgar peças nas redes sociais.",
        imagem: {
          src: "assets/img/bonus-livro-4.png",
          sm: "assets/img/bonus-livro-4-sm.png",
          alt: "Capa do livro Guia para Divulgar suas Criações"
        },
        capa: "creme",
        icone: "camera",
        planos: ["completo"],
        pronto: true
      },
    ],
  },

  /* 10. DEPOIMENTOS — somente reais e autorizados */
  depoimentos: {
    titulo: "Veja as criações de quem [[rosa]]já começou a aprender![[/rosa]]",
    itens: [
      // { nome: "Primeiro nome", texto: "Depoimento real...", foto: { src: "assets/img/aluna-1.jpg", sm: "", alt: "Peça criada por ...", ilustrativa: false }, autorizado: true },
    ],
  },

  /* 11. OBJEÇÕES */
  objecoes: {
    titulo: "Mas será que [[vinho]]eu consigo aprender?[[/vinho]]",
    itens: [
      { icone: "agulha", titulo: "Nunca fiz bordado", texto: "Você começa conhecendo os materiais e os movimentos básicos da técnica." },
      { icone: "lapis", titulo: "Não sei desenhar", texto: "É possível utilizar moldes para orientar os primeiros projetos." },
      { icone: "casa", titulo: "Não tenho um ateliê", texto: "É possível iniciar com um espaço simples e os materiais adequados." },
      { icone: "sacola", titulo: "Quero fazer peças para vender", texto: "O treinamento também pode incluir orientações de acabamento, apresentação e precificação, permitindo explorar possibilidades comerciais." },
    ],
  },

  /* 12. RENDA EXTRA — sem promessas de ganhos */
  renda: {
    titulo: "E se essa nova habilidade também abrisse portas para uma [[rosa]]renda extra?[[/rosa]]",
    paragrafos: [
      "Além de decorar sua própria casa e criar presentes personalizados, você pode explorar a possibilidade de oferecer peças artesanais para outras pessoas.",
      "Imagine desenvolver sua coleção de quadros em bastidor, flores em relevo e aplicações decorativas.",
      "Com prática, organização e divulgação, você pode estudar a demanda, calcular custos e começar a apresentar seus trabalhos.",
    ],
    beneficios: [
      "Possibilidade de produzir em casa.",
      "Diferentes modelos para personalizar.",
      "Peças artesanais para presentear ou comercializar.",
      "Orientações básicas para precificação e divulgação, quando incluídas no curso.",
    ],
    aviso: "Resultados financeiros dependem de fatores como prática, qualidade, custos, divulgação e demanda. Não há garantia de ganhos.",
    imagem: FOTO("renda-colecao", "Coleção de peças em Punch Needle organizada como vitrine de ateliê"),
  },

  /* 13. PLANOS — preços e conteúdos EDITÁVEIS (propostas de teste).
         materiaisProntos: false → o plano NÃO aparece na versão publicada. */
  planos: {
    titulo: "Escolha o seu plano e [[rosa]]comece hoje mesmo[[/rosa]]",
    subtitulo: "Dois caminhos para começar: escolha o que combina com o seu momento.",
    itens: [
      {
        id: "essencial",
        rotulo: "Plano Essencial",
        nome: "Vivendo de Bordado Russo — Primeiros Passos",
        preco: 10.0,
        descricao: "",
        inclui: [
          "Acesso Vitalício ao Conteúdo",
          "Atualizações Semanais",
          "Aprenda no seu ritmo",
          "Suporte 24h no WhatsApp",
          "Entrega Imediata por E-mail"
        ],
        botao: "Quero o Plano Essencial",
        checkoutUrl: "https://pay.cakto.com.br/z9kjzod", // link exato do checkout deste plano
        materiaisProntos: true,
        destaque: false,
      },
      {
        id: "completo",
        rotulo: "Plano Completo",
        nome: "Vivendo de Bordado Russo — Coleção Completa",
        preco: 47.9,
        descricao: "",
        inclui: [
          "Curso Completo Bordado Russo",
          "Curso em video aula",
          "Acesso Vitalício Flexível",
          "Suporte Prioritário 24h no WhatsApp",
          "Entrega Imediata por whatsapp",
          "Garantia Incondicional de 7 Dias",
          "comunidade whatsapp"
        ],
        botao: "Quero o plano Completa",
        checkoutUrl: "https://pay.cakto.com.br/pc7q2km",
        materiaisProntos: true,
        destaque: true,
        faixa: "Mais projetos e materiais complementares",
      },
    ],
    // Tabela comparativa: true = incluso, false = não incluso, ou um texto.
    comparativo: [
      { item: "Fundamentos da técnica", essencial: true, completo: true },
      { item: "Aulas básicas para iniciantes", essencial: true, completo: true },
      { item: "Primeiros projetos florais", essencial: true, completo: true },
      { item: "Guia de materiais", essencial: true, completo: true },
      { item: "Moldes para imprimir", essencial: "10 moldes", completo: "30 moldes" },
      { item: "Projetos decorativos adicionais", essencial: false, completo: true },
      { item: "Aulas de acabamento", essencial: false, completo: true },
      { item: "Calculadora de precificação", essencial: false, completo: true },
      { item: "Guia de divulgação", essencial: false, completo: true },
      { item: "Catálogo de ideias decorativas", essencial: false, completo: true },
    ],
  },

  /* 14. GARANTIA E SEGURANÇA */
  seguranca: {
    titulo: "Aprenda com [[rosa]]mais tranquilidade[[/rosa]]",
    textoLegal:
      "Conforme o art. 49 do Código de Defesa do Consumidor, compras feitas pela internet podem ser canceladas em até {{garantia.diasArrependimento}} dias, contados da compra ou do recebimento do acesso, com devolução dos valores pagos.",
    cartoes: [
      { icone: "escudo", titulo: "Reembolso", texto: "Para solicitar, faça o pedido {{garantia.comoSolicitar}}. {{garantia.prazoEstorno}}" },
      { icone: "cartao", titulo: "Pagamento", texto: "Formas de pagamento disponíveis: {{pagamento.metodos}}." },
      { icone: "play", titulo: "Acesso ao conteúdo", texto: "Após a confirmação do pagamento, o acesso é enviado {{plataforma.formaAcesso}}." },
      { icone: "email", titulo: "Atendimento", texto: "Canal oficial de atendimento: {{suporte.email}}." },
    ],
  },

  /* 15. ENTREGA DIGITAL */
  entrega: {
    titulo: "Aprenda no seu ritmo, [[vinho]]no celular ou computador![[/vinho]]",
    texto:
      "Após a confirmação do pagamento, você recebe o acesso ao treinamento pela plataforma {{plataforma.nome}}, {{plataforma.formaAcesso}}.",
    recursos: ["Módulos organizados", "Aulas demonstrativas", "Materiais complementares", "PDFs para download", "Conteúdos disponíveis conforme o plano"],
  },

  /* 16. PERGUNTAS FREQUENTES — use {{chaves}} para dados reais */
  faq: {
    titulo: "Perguntas [[rosa]]frequentes[[/rosa]]",
    itens: [
      { p: "O que é Bordado Russo ou Punch Needle?", r: "É uma técnica de bordado feita com uma agulha especial, oca, que empurra o fio através do tecido. Do lado da frente, formam-se pequenas laçadas que criam uma textura macia e volumosa — o famoso efeito em alto-relevo usado em quadros, flores, almofadas e peças decorativas." },
      { p: "Preciso saber bordar para começar?", r: "Não. A proposta do treinamento é começar do zero, apresentando os materiais, a preparação do tecido e os movimentos básicos antes dos primeiros projetos." },
      { p: "Quais materiais vou precisar comprar?", r: "Basicamente: uma agulha de Punch Needle, tecido próprio para a técnica (como o monk's cloth), fios compatíveis com a agulha, um bastidor ou moldura que mantenha o tecido bem esticado e uma tesoura. O Guia de Materiais orienta suas escolhas." },
      { p: "Consigo aprender utilizando o celular?", r: "Sim. O conteúdo é acessado pela plataforma {{plataforma.nome}}, que pode ser aberta no celular, tablet ou computador." },
      { p: "O treinamento inclui videoaulas?", r: "{{entregaFormato}}" },
      { p: "Qual a diferença entre o Plano Essencial e o Completo?", r: "{{diferencaPlanos}}" },
      { p: "Posso utilizar minhas peças para vender?", r: "Sim. As peças que você produzir com as suas mãos podem ser oferecidas e vendidas. {{politicas.usoComercialMoldes}} Lembre-se: resultados de vendas dependem de prática, qualidade, divulgação e demanda, sem garantia de ganhos." },
      { p: "Como funciona a entrega do conteúdo?", r: "Após a confirmação do pagamento, o acesso é enviado {{plataforma.formaAcesso}}. Prazo de liberação: {{plataforma.prazoLiberacao}}." },
      { p: "Por quanto tempo terei acesso?", r: "O acesso fica disponível por {{plataforma.prazoAcesso}}." },
      { p: "Como funciona a garantia?", r: "Você pode exercer o direito de arrependimento em até {{garantia.diasArrependimento}} dias após a compra, conforme o art. 49 do Código de Defesa do Consumidor. A solicitação é feita {{garantia.comoSolicitar}}." },
      { p: "Como entrar em contato com o suporte?", r: "Pelo e-mail {{suporte.email}}. Atendimento: {{suporte.horario}}." },
    ],
  },
  // Usado na pergunta sobre videoaulas (descreva o formato real das aulas).
  entregaFormato: "", // ex.: "Sim. As aulas são em vídeo, gravadas em close nas mãos, com materiais em PDF."

  /* 17. CHAMADA FINAL */
  ctaFinal: {
    titulo: "Sua primeira peça em Bordado Russo começa com um [[ouro]]simples ponto![[/ouro]]",
    subtitulo: "Aprenda uma técnica cheia de possibilidades e descubra o prazer de criar decorações com suas próprias mãos.",
    botao: "Sim! Quero aprender Bordado Russo",
    imagem: FOTO("cta-final", "Quadro de rosas em Punch Needle sobre fundo vinho"),
  },

  /* 18. RODAPÉ */
  rodape: {
    avisoResultados:
      "As imagens identificadas como ilustrativas representam possibilidades da técnica. Os resultados individuais dependem da prática e dedicação de cada pessoa. Nenhuma informação desta página representa promessa de renda.",
    avisoMeta:
      "Este site não é afiliado ao Facebook, Instagram ou à Meta Platforms, Inc.",
  },
};
