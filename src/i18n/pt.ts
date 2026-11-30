import type { Dict } from './en';

export const pt: Dict = {
  code: 'pt',
  htmlLang: 'pt-BR',
  ogLocale: 'pt_BR',
  name: 'Português',
  short: 'PT',

  meta: {
    home: {
      title: 'Bible Word: AI Study & Notes – Leia, grave e ore',
      description:
        'Leia a Bíblia offline no seu idioma, grave o culto e transforme em estudo com IA, e ore junto no Mural de Orações. Grátis no Android.',
    },
    privacy: {
      title: 'Política de Privacidade – Bible Word',
      description: 'Como o Bible Word coleta, usa e protege seus dados, e as escolhas que você tem.',
    },
    terms: {
      title: 'Termos de Uso – Bible Word',
      description: 'Os termos que valem ao usar o Bible Word: gravações, conteúdo de IA, Mural de Orações e assinaturas.',
    },
    support: {
      title: 'Suporte e exclusão de dados – Bible Word',
      description: 'Fale com o suporte do Bible Word e peça a exclusão dos seus dados.',
    },
    notFound: { title: 'Página não encontrada – Bible Word', description: 'Esta página não foi encontrada.' },
  },

  a11y: {
    skip: 'Pular para o conteúdo',
    mainNav: 'Navegação principal',
    menu: 'Menu',
    language: 'Idioma',
    langSuggest: 'Esta página também está disponível em português.',
    langSuggestLink: 'Ver em português',
    dismiss: 'Fechar',
    tableOfContents: 'Índice',
    toc: 'Conteúdo',
  },

  nav: {
    features: 'Recursos',
    how: 'Como funciona',
    pricing: 'Planos',
    faq: 'Dúvidas',
    getApp: 'Baixar o app',
  },

  hero: {
    badge: 'Android · iOS em breve',
    title: 'Leia. Grave. Ore.',
    subtitle:
      'Leia a Bíblia no seu idioma, grave o culto e transforme-o em um estudo profundo com IA, e ore junto com uma comunidade.',
    ctaPlay: 'Disponível no Google Play',
    ctaStore: 'Baixar na App Store',
    ctaHow: 'Veja como funciona',
    note: 'Comece de graça. Sem precisar de conta.',
    phoneLabel: 'App Bible Word mostrando João 3:16',
    phoneBook: 'João 3',
    phoneVersion: 'KJV',
    phoneVerses: [
      { n: '14', t: 'And as Moses lifted up the serpent in the wilderness, even so must the Son of man be lifted up:' },
      { n: '15', t: 'That whosoever believeth in him should not perish, but have eternal life.' },
      {
        n: '16',
        t: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
        hl: true,
      },
    ],
    phoneTabs: ['Ler', 'Gravar', 'Orar'],
  },

  pillars: {
    title: 'Um lugar tranquilo para o seu caminhar diário',
    items: [
      { key: 'read', title: 'Ler', text: 'A Bíblia completa em várias versões, offline, com busca rápida e ferramentas simples para versículos.' },
      { key: 'record', title: 'Gravar', text: 'Grave o culto e receba a transcrição e um resumo por IA para rever e compartilhar.' },
      { key: 'pray', title: 'Orar', text: 'Compartilhe pedidos e testemunhos, diga “Amém” e anime outras pessoas no Mural de Orações.' },
    ],
  },

  features: {
    id: 'features',
    title: 'Tudo o que você precisa para estudar e crescer',
    intro: 'Feito para uma leitura calma e focada, com um design que não atrapalha.',
    items: [
      {
        key: 'reader',
        title: 'Leitor da Bíblia que funciona offline',
        text: 'Várias versões já vêm no app, então você lê em qualquer lugar. No primeiro uso, a Bíblia abre em uma versão que combina com o idioma do app.',
      },
      {
        key: 'search',
        title: 'Busca rápida',
        text: 'Vá direto a “João 3:16” ou busque por texto. Atalhos de referência, seletores de livro e versão e temas de leitura (alguns são Premium) agilizam tudo.',
      },
      {
        key: 'verse',
        title: 'Ferramentas de versículos',
        text: 'Selecione versículos para destacar, favoritar, marcar e compartilhar, e encontre depois os trechos que importam para você.',
      },
      {
        key: 'daily',
        title: 'Versículo do dia e imagens de frases',
        text: 'Um versículo espera por você na tela inicial. Transforme um versículo ou uma frase da pregação em imagem, com fundos e fontes, e compartilhe ou salve.',
      },
      {
        key: 'record',
        title: 'Grave o seu culto',
        text: 'Um gravador em tela cheia que continua com a tela bloqueada, até 2 horas por gravação. Informe igreja, pregador e tipo de reunião: celebração, escola bíblica, culto de jovens ou oração.',
      },
      {
        key: 'journal',
        title: 'Diário Espiritual',
        text: 'Cada gravação e resumo fica guardado no seu diário pessoal, com estatísticas. Compartilhe um resumo como texto quando quiser.',
      },
      {
        key: 'wall',
        title: 'Mural de Orações',
        text: 'Um feed da comunidade com pedidos de oração e testemunhos. Publique (de forma anônima, se preferir), reaja com “Amém”, comente e receba notificações.',
      },
      {
        key: 'widget',
        title: 'Widget na tela inicial',
        text: 'Versículos e frases na tela inicial, atualizados duas vezes por dia, no Android e no iOS. Escolha fundo, fonte e cores.',
      },
      {
        key: 'haptics',
        title: 'Vibração suave e design calmo',
        text: 'Retorno tátil discreto e uma interface tranquila, focada na leitura, que coloca o texto em primeiro lugar.',
      },
    ],
  },

  how: {
    id: 'como-funciona',
    title: 'Como funciona o estudo com IA',
    intro: 'Do púlpito a um estudo claro, em quatro passos.',
    steps: [
      { title: 'Gravar', text: 'Abra o gravador na igreja e deixe rodando, mesmo com a tela bloqueada.' },
      { title: 'Enviar', text: 'Salve a gravação e o app envia o áudio com segurança para processamento.' },
      { title: 'Transcrever', text: 'O áudio é transformado em uma transcrição escrita.' },
      {
        title: 'Resumo',
        text: 'A IA escreve um resumo com pontos centrais, escrituras citadas e tópicos práticos, no idioma do seu app.',
      },
    ],
    exampleLabel: 'Exemplo',
    exampleNote: 'Texto fictício, apenas para ilustração.',
    example: {
      title: 'Andar por fé, e não pelo que se vê',
      theme: 'Confiar em Deus quando o caminho à frente não está claro.',
      themeLabel: 'Tema central',
      pointsLabel: 'Pontos centrais',
      points: [
        'Fé é confiar em quem Deus é, e não ter certeza do que vem depois.',
        'A direção de Deus muitas vezes vem um passo de cada vez.',
        'A comunidade nos ajuda a continuar caminhando quando estamos cansados.',
      ],
      scripturesLabel: 'Escrituras citadas',
      scriptures: ['2 Coríntios 5:7', 'Hebreus 11:1', 'Provérbios 3:5–6'],
      applicationsLabel: 'Aplicações práticas',
      applications: [
        'Anote uma decisão que você está adiando e ore sobre ela nesta semana.',
        'Peça a um amigo que caminhe com você nisso.',
      ],
      quoteLabel: 'Frase de maior impacto',
      quote: 'A fé não tira a neblina. Ela nos ensina a caminhar nela.',
    },
    disclaimer:
      'Os resumos são gerados automaticamente e podem conter erros. Confira os detalhes importantes com a gravação original e com a Bíblia.',
    consent:
      'Grave apenas onde você tem permissão da igreja e do pregador. O áudio é enviado a provedores de IA para transcrição; leia a Política de Privacidade para saber os detalhes.',
  },

  wall: {
    title: 'O Mural de Orações: orem juntos',
    intro:
      'Um espaço acolhedor e moderado para compartilhar pedidos de oração e testemunhos, e animar pessoas que você talvez nunca conheça.',
    points: [
      { title: 'Uma comunidade que se importa', text: 'Publique um pedido ou testemunho, reaja com “Amém” e deixe um comentário gentil. Você recebe notificações quando outras pessoas respondem.' },
      { title: 'Publique de forma anônima', text: 'Prefere não usar seu nome? Publique anonimamente. Os outros usuários não verão seu nome nem sua foto.' },
      { title: 'Moderação e denúncias', text: 'Qualquer pessoa pode denunciar publicações e comentários inadequados. Analisamos as denúncias e removemos o que viola os nossos Termos.' },
    ],
    note: 'As publicações ficam visíveis para outros usuários do app. Evite compartilhar dados sensíveis seus ou de outras pessoas.',
    mock: {
      label: 'Exemplo',
      cards: [
        { who: 'Anônimo', kind: 'Pedido de oração', text: 'Orem por paz na minha família nesta semana.', amen: 'Amém' },
        { who: 'Anônimo', kind: 'Testemunho', text: 'Grato por uma porta que se abriu depois de um longo tempo de espera.', amen: 'Amém' },
      ],
    },
  },

  widget: {
    title: 'A Palavra na sua tela inicial',
    text: 'Adicione o widget do Bible Word no Android ou no iOS para ver versículos e frases de relance. Ele é atualizado duas vezes por dia, e você personaliza fundo, fonte e cores.',
    items: ['Versículos e frases', 'Atualizado duas vezes por dia', 'Fundo, fonte e cores personalizáveis'],
    mockLabel: 'Prévia do widget',
    mockVerse: 'The Lord is my shepherd; I shall not want.',
    mockRef: 'Salmo 23:1 · KJV',
  },

  versions: {
    id: 'idiomas',
    title: 'Seu idioma, sua versão da Bíblia',
    intro:
      'O app fala 8 idiomas. O texto bíblico nunca é traduzido por máquina: ele sempre segue a versão da Bíblia que você escolher.',
    appLanguagesTitle: 'Idiomas do app',
    appLanguages: ['Português (Brasil)', 'English', 'Español', 'Français', 'Italiano', 'Deutsch', 'Norsk', 'Русский'],
    versionsTitle: 'Versões da Bíblia incluídas',
    groups: [
      { lang: 'Português', list: ['Tradução Brasileira', 'Bíblia Livre', 'João Ferreira de Almeida'] },
      { lang: 'English', list: ['King James', 'American Standard', 'World English Bible', 'Darby', 'Young’s Literal', 'Douay-Rheims', 'JPS'] },
      { lang: 'Español', list: ['Reina-Valera 1909'] },
      { lang: 'Français', list: ['Louis Segond', 'Darby'] },
      { lang: 'Italiano', list: ['Riveduta', 'Diodati'] },
      { lang: 'Deutsch', list: ['Luther 1912'] },
      { lang: 'Norsk', list: ['Norwegian'] },
      { lang: 'Русский', list: ['Synodal'] },
      { lang: 'العربية', list: ['Smith & Van Dyck'] },
    ],
  },

  pricing: {
    id: 'planos',
    title: 'Grátis para começar, Premium quando precisar de mais',
    intro: 'Escolha o plano que combina com a frequência com que você grava.',
    colFeature: 'O que você recebe',
    colFree: 'Grátis',
    colPremium: 'Premium',
    yes: 'Incluído',
    no: 'Não incluído',
    rows: [
      { label: 'Gravações com IA por mês-calendário (transcrição + resumo)', free: '1', premium: 'Até 10', text: true },
      { label: 'A Bíblia completa, offline', free: true, premium: true },
      { label: 'Busca e ferramentas de versículos', free: true, premium: true },
      { label: 'Diário Espiritual', free: true, premium: true },
      { label: 'Mural de Orações', free: true, premium: true },
      { label: 'Temas bíblicos Premium exclusivos', free: false, premium: true },
      { label: 'Outros benefícios Premium mostrados no paywall do app', free: false, premium: true },
    ],
    billingTitle: 'Cobrança em palavras simples',
    billing: [
      'O Premium é uma assinatura mensal ou anual. O plano anual custa menos por mês do que o mensal.',
      'Os preços são definidos pela loja e variam por país. Veja o preço na sua loja. Um teste grátis pode estar disponível.',
      'As assinaturas renovam automaticamente, a menos que você cancele pelo menos 24 horas antes do fim do período. Cancele quando quiser nas configurações de assinaturas do Google Play ou da App Store; apagar o app não cancela a assinatura.',
    ],
  },

  faq: {
    id: 'duvidas',
    title: 'Perguntas frequentes',
    items: [
      {
        q: 'O Bible Word é grátis?',
        a: 'Sim, você pode começar de graça: Bíblia completa, busca, ferramentas de versículos, diário e Mural de Orações, mais 1 gravação com IA por mês-calendário. O Premium sobe o limite para até 10 gravações com IA por mês e inclui temas bíblicos exclusivos e outros benefícios mostrados no app.',
      },
      {
        q: 'Preciso criar uma conta?',
        a: 'Não é preciso conta nem senha. O app cria um identificador anônimo aleatório no seu aparelho. Dados do perfil, como nome, e-mail, país, cidade, igreja e foto, são opcionais.',
      },
      {
        q: 'Funciona offline?',
        a: 'O leitor da Bíblia funciona offline porque as versões já vêm no app. Recursos que precisam de conexão, como enviar uma gravação para transcrição ou usar o Mural de Orações, exigem internet.',
      },
      {
        q: 'Quais versões da Bíblia estão incluídas?',
        a: 'Versões em português, inglês, espanhol, francês, italiano, alemão, norueguês, russo e árabe, incluindo King James, Reina-Valera 1909, Louis Segond, Luther 1912 e outras. Veja a lista completa na seção de idiomas acima.',
      },
      {
        q: 'Minha gravação é privada?',
        a: 'Suas gravações e resumos ficam no seu diário pessoal, e apenas o que você publica no Mural de Orações fica visível para outras pessoas. Para gerar transcrições e resumos, o áudio é enviado a provedores de IA de terceiros (a Política de Privacidade os lista). O app não usa sua localização e não lê seus contatos. Grave apenas onde você tem permissão.',
      },
      {
        q: 'Em quais idiomas a IA escreve o resumo?',
        a: 'O resumo é escrito no idioma do seu app: português (Brasil), inglês, espanhol, francês, italiano, alemão, norueguês ou russo.',
      },
      {
        q: 'Como cancelo o Premium?',
        a: 'Na sua conta da loja: Google Play (Pagamentos e assinaturas) ou Apple (Ajustes → seu nome → Assinaturas). Apagar o app não cancela a assinatura.',
      },
      {
        q: 'Como apago os meus dados?',
        a: 'No app você pode excluir uma gravação do diário, apagar suas publicações e comentários do Mural de Orações e editar ou limpar o perfil. Para pedir que apaguemos tudo, siga os passos da página de suporte.',
        link: true,
      },
      {
        q: 'Posso usar na minha igreja?',
        a: 'Sim. Muita gente usa para estudar pessoalmente as mensagens que ouve. Sempre obtenha a permissão da igreja e do pregador antes de gravar.',
      },
      {
        q: 'É para alguma denominação específica?',
        a: 'Não. O Bible Word é para cristãos de todas as tradições. Escolher uma denominação na configuração inicial é opcional.',
      },
    ],
    supportLink: 'Abrir a página de suporte',
  },

  cta: {
    title: 'Abra a sua Bíblia, onde estiver',
    text: 'Baixe o Bible Word e comece a ler, gravar e orar.',
  },

  footer: {
    tagline: 'Leia. Grave. Ore.',
    privacy: 'Política de Privacidade',
    terms: 'Termos de Uso',
    support: 'Suporte e exclusão de dados',
    contact: 'Contato',
    rights: 'Todos os direitos reservados.',
    legalHeading: 'Legal',
    appHeading: 'App',
  },

  legal: {
    privacyTitle: 'Bible Word: AI Study & Notes: Política de Privacidade',
    termsTitle: 'Bible Word: AI Study & Notes: Termos de Uso',
    lastUpdated: 'Última atualização:',
    print: 'Imprimir esta página',
  },

  support: {
    h1: 'Suporte e exclusão de dados',
    intro: 'Teremos prazer em ajudar. Escreva para nós e responderemos assim que possível.',
    contactTitle: 'Fale com o suporte',
    contactText: 'Envie um e-mail para',
    contactSubject: 'Suporte Bible Word',
    deleteTitle: 'Peça a exclusão dos seus dados',
    deleteText: 'Você pode pedir que apaguemos os dados que temos sobre você. Envie um e-mail para',
    deleteSubjectIntro: 'com o assunto',
    deleteSubject: 'Data deletion request',
    findTitle: 'Ajude-nos a encontrar seus dados',
    findText:
      'O Bible Word não tem conta protegida por senha, então precisamos de algumas informações para localizar seus dados e confirmar que o pedido é seu. Inclua:',
    findItems: [
      'O e-mail usado no seu perfil, se você definiu um.',
      'A data aproximada e o conteúdo das suas publicações ou comentários no Mural de Orações.',
      'As datas aproximadas das gravações que você quer apagar.',
    ],
    findNote:
      'O identificador anônimo criado no seu aparelho não aparece atualmente no app, então você não precisa enviá-lo.',
    timeTitle: 'Quanto tempo leva',
    timeText: 'Respondemos em até 30 dias. Podemos fazer perguntas adicionais para confirmar o pedido. Depois da exclusão, cópias podem permanecer em backups por um período limitado até serem sobrescritas.',
    inAppTitle: 'Apague os dados você mesmo no app',
    inAppItems: [
      { b: 'Gravações:', t: 'abra a gravação no diário e escolha excluir. Isso remove também a transcrição e o resumo.' },
      { b: 'Mural de Orações:', t: 'apague suas próprias publicações e comentários no app.' },
      { b: 'Perfil:', t: 'vá em Perfil → Editar para alterar ou limpar nome, e-mail, país, cidade, igreja e foto.' },
    ],
    subTitle: 'Gerencie sua assinatura',
    subText:
      'As assinaturas são gerenciadas pela loja. Cancele no Google Play (Pagamentos e assinaturas) ou, no iOS, em Ajustes → seu nome → Assinaturas. Não podemos cancelar nem reembolsar compras feitas nas lojas.',
    moreTitle: 'Mais informações',
    privacyLink: 'Ler a Política de Privacidade',
    termsLink: 'Ler os Termos de Uso',
  },

  notFound: {
    h1: 'Página não encontrada',
    text: 'A página que você procura não existe ou foi movida.',
    home: 'Voltar para a página inicial',
  },
};
