/**
 * Conteúdo das páginas de serviço.
 *
 * Cada serviço vira uma página própria em /servicos/<slug>/. A home continua
 * apresentando todos em resumo; aqui mora o texto longo, o que está incluso,
 * para quem serve e as perguntas frequentes — que é o que o Google indexa e o
 * que as IAs conseguem citar.
 *
 * Nada aqui inventa número, cliente ou resultado. Quando tivermos cases reais,
 * é aqui que eles entram.
 */

export interface FaqItem {
  q: string;
  a: string;
}

export interface Servico {
  slug: string;
  /** Nome curto, usado em menus e listas. */
  title: string;
  /** H1 e título da aba. */
  heading: string;
  icon: string;
  /** Meta description: entre 70 e 160 caracteres. */
  description: string;
  /** Primeiro parágrafo da página. Responde "o que é" em 2 frases. */
  intro: string;
  /** Resposta direta, em uma frase, para a IA extrair. */
  resposta: string;
  pontos: string[];
  secoes: { title: string; text: string }[];
  paraQuem: string[];
  faq: FaqItem[];
}

export const servicos: Servico[] = [
  {
    slug: 'gestao-de-redes-sociais',
    title: 'Gestão de redes sociais',
    heading: 'Gestão de redes sociais',
    icon: 'ph:heart-duotone',
    description:
      'Planejamento, criação e publicação de conteúdo para Instagram e redes sociais, com calendário editorial e acompanhamento de resultados.',
    intro:
      'Gestão de redes sociais é cuidar da presença da sua marca nas plataformas onde o seu cliente já passa o dia. Não é postar por postar: é ter um plano do que falar, quando falar e por quê.',
    resposta:
      'A gestão de redes sociais da Brann cobre planejamento editorial, criação de posts, artes e vídeos, publicação e relatório mensal de resultados.',
    pontos: [
      'Planejamento de conteúdo alinhado ao seu posicionamento',
      'Criação de posts, artes e vídeos',
      'Publicação e acompanhamento dos resultados',
    ],
    secoes: [
      {
        title: 'Começa pelo planejamento, não pelo post',
        text: 'Antes da primeira arte, a gente entende o que a sua empresa faz, para quem vende e como quer ser percebida. Desse entendimento sai um calendário editorial com os temas do mês, os formatos de cada publicação e o papel de cada uma: atrair, explicar, provar ou vender. É esse plano que evita o perfil que posta muito e comunica pouco.',
      },
      {
        title: 'Criação que parece da sua marca',
        text: 'Posts, carrosséis, stories e vídeos curtos são produzidos dentro da sua identidade visual — mesmas cores, mesma tipografia, mesmo tom de voz. Se a identidade ainda não existe ou está confusa, tratamos isso antes, na criação de identidade visual, porque conteúdo bom em marca indefinida não constrói lembrança.',
      },
      {
        title: 'Publicação e constância',
        text: 'A constância é o que faz a rede social funcionar. Assumimos o calendário, publicamos nos dias combinados e mantemos o perfil vivo, inclusive nas semanas em que a sua equipe está ocupada com o resto da operação.',
      },
      {
        title: 'Relatório que diz alguma coisa',
        text: 'Todo mês você recebe um relatório com alcance, crescimento, melhores publicações e o que vamos ajustar no mês seguinte. Em português, sem jargão e sem métricas que não mudam decisão nenhuma.',
      },
    ],
    paraQuem: [
      'Empresas que têm perfil criado mas postam sem frequência',
      'Negócios que já tentaram manter as redes com a equipe interna e não deu conta',
      'Marcas que querem parecer tão profissionais quanto já são no atendimento',
    ],
    faq: [
      {
        q: 'Quantas publicações por mês estão incluídas?',
        a: 'Depende do plano e do objetivo da marca. Montamos o volume junto com você na primeira conversa, considerando o que faz sentido para o seu segmento — frequência alta sem conteúdo relevante não ajuda.',
      },
      {
        q: 'Vocês respondem comentários e mensagens?',
        a: 'O atendimento a comentários e direct pode entrar no escopo. Combinamos isso no início, porque envolve prazo de resposta e acesso a informações comerciais da sua empresa.',
      },
      {
        q: 'Precisamos gravar os vídeos?',
        a: 'Em muitos casos sim, e nós dirigimos a gravação. Também produzimos vídeos com nossa equipe quando o formato pede — veja produção de vídeos.',
      },
      {
        q: 'Em quanto tempo aparecem resultados?',
        a: 'Crescimento consistente em redes sociais costuma levar alguns meses. Os primeiros sinais, como aumento de alcance e de mensagens recebidas, geralmente aparecem antes disso.',
      },
    ],
  },
  {
    slug: 'criacao-de-sites',
    title: 'Criação de site',
    heading: 'Criação de sites',
    icon: 'ph:browser-duotone',
    description:
      'Criação de sites rápidos, responsivos e pensados para conversão, com estrutura preparada para ser encontrada no Google.',
    intro:
      'Um site não precisa só existir: ele precisa carregar rápido, funcionar bem no celular e levar quem chega até o contato. É assim que a gente constrói.',
    resposta:
      'A Brann cria sites institucionais e landing pages com foco em velocidade, experiência no celular, conversão em contato e estrutura preparada para SEO.',
    pontos: [
      'Layout que funciona bem no celular',
      'Estrutura pensada para conversão',
      'Botão direto para o seu WhatsApp',
    ],
    secoes: [
      {
        title: 'Velocidade não é detalhe',
        text: 'Site pesado perde visita antes de carregar, e velocidade é critério de ranqueamento no Google. Trabalhamos com páginas estáticas, imagens otimizadas e o mínimo de JavaScript necessário. Na prática: abre rápido no 4G, em celular comum, que é como a maior parte das pessoas vai acessar.',
      },
      {
        title: 'O celular vem primeiro',
        text: 'A maioria do tráfego de empresas locais vem do celular. Então o layout é desenhado para a tela pequena primeiro, e depois adaptado para o computador — não o contrário. Botões no tamanho do dedo, texto legível sem zoom, formulário curto.',
      },
      {
        title: 'Estrutura que leva ao contato',
        text: 'Cada seção tem uma função e um caminho até a ação. O botão de WhatsApp fica acessível do começo ao fim da página, e o conteúdo responde as dúvidas que travam a decisão antes de pedir o contato.',
      },
      {
        title: 'Pronto para ser encontrado',
        text: 'Entregamos o site já com títulos e descrições definidos, endereços de página organizados, sitemap, dados estruturados e imagens com texto alternativo. É a base do SEO estrutural, feita durante a construção em vez de remendada depois.',
      },
    ],
    paraQuem: [
      'Empresas sem site, que hoje só têm Instagram',
      'Negócios com site antigo, lento ou que não funciona bem no celular',
      'Quem precisa de uma landing page para uma campanha específica',
    ],
    faq: [
      {
        q: 'Quanto tempo leva para ficar pronto?',
        a: 'Um site institucional costuma levar de algumas semanas a pouco mais de um mês, dependendo do número de páginas e, principalmente, da agilidade na aprovação de textos e imagens.',
      },
      {
        q: 'O site é feito em WordPress?',
        a: 'Avaliamos caso a caso. Para sites institucionais priorizamos tecnologias que geram páginas estáticas, mais rápidas e mais seguras. Quando o projeto exige um painel para a sua equipe publicar conteúdo, adotamos a ferramenta que melhor atende.',
      },
      {
        q: 'Vocês cuidam do domínio e da hospedagem?',
        a: 'Sim, orientamos ou cuidamos do registro do domínio e da publicação. O domínio fica sempre no nome da sua empresa.',
      },
      {
        q: 'Depois de pronto, conseguimos editar?',
        a: 'Conversamos sobre isso antes de começar. Dá para entregar com área de edição ou manter as alterações conosco, por manutenção. As duas formas funcionam, mudam o custo e a autonomia.',
      },
    ],
  },
  {
    slug: 'identidade-visual',
    title: 'Criação de identidade visual',
    heading: 'Criação de identidade visual e branding',
    icon: 'ph:palette-duotone',
    description:
      'Identidade visual e posicionamento de marca: logo, paleta, tipografia e manual de uso, para a sua empresa ser percebida como quer.',
    intro:
      'Identidade visual é mais do que um logo bonito. É o conjunto de sinais que faz alguém reconhecer a sua marca antes mesmo de ler o nome.',
    resposta:
      'A criação de identidade visual da Brann entrega posicionamento, logo, paleta de cores, tipografia e manual de aplicação, para a marca ser consistente em todos os pontos de contato.',
    pontos: [
      'Posicionamento claro no mercado',
      'Identidade visual consistente',
      'Reputação sólida com o seu público',
    ],
    secoes: [
      {
        title: 'Posicionamento antes do desenho',
        text: 'Começamos pela pergunta mais difícil: o que a sua empresa quer que as pessoas pensem quando ouvem o nome dela? Público, concorrência, diferencial real e tom de voz. Sem essa definição, o design vira gosto pessoal — do cliente ou do designer — e não resolve nada.',
      },
      {
        title: 'O sistema visual',
        text: 'Logo nas variações que o dia a dia exige, paleta de cores com os usos de cada uma, tipografia para título e texto, e os elementos de apoio que dão personalidade. O objetivo é que um post, um cartão e o site pareçam da mesma empresa sem precisar do logo em tudo.',
      },
      {
        title: 'Manual de uso',
        text: 'Entregamos as regras de aplicação: tamanhos mínimos, espaçamento, o que pode e o que não pode. É o que impede a marca de se desfazer quando outra pessoa precisar montar um material.',
      },
      {
        title: 'Branding é de longo prazo',
        text: 'Identidade visual é o começo. O valor aparece na repetição: mesma linguagem no Instagram, no site, no orçamento, no uniforme. Por isso a identidade conversa com todos os outros serviços e não vive isolada em um arquivo.',
      },
    ],
    paraQuem: [
      'Empresas novas, definindo a marca do zero',
      'Negócios que cresceram e têm uma marca que não acompanha mais o tamanho',
      'Marcas com materiais desencontrados, cada um com uma cor e uma fonte',
    ],
    faq: [
      {
        q: 'Vocês fazem só o logo?',
        a: 'Fazemos, mas raramente recomendamos. Logo sem paleta, tipografia e regra de uso tende a ser aplicado de qualquer jeito e perde o efeito em poucos meses.',
      },
      {
        q: 'Quantas opções de logo são apresentadas?',
        a: 'Apresentamos propostas fundamentadas no posicionamento definido, com rodadas de ajuste combinadas no início. O número exato entra na proposta.',
      },
      {
        q: 'Recebemos os arquivos editáveis?',
        a: 'Sim. Você recebe os arquivos abertos e nos formatos de uso, impresso e digital. A marca é sua.',
      },
      {
        q: 'Dá para fazer identidade visual sem trocar o nome da empresa?',
        a: 'Dá. Naming é um trabalho à parte. Na maioria dos casos o nome fica e o que muda é como ele é apresentado.',
      },
    ],
  },
  {
    slug: 'producao-de-videos',
    title: 'Produção de vídeos',
    heading: 'Produção de vídeos para redes sociais',
    icon: 'ph:video-camera-duotone',
    description:
      'Roteiro, gravação e edição de vídeos para Instagram, Reels e campanhas, pensados para prender atenção nos primeiros segundos.',
    intro:
      'Vídeo é o formato que mais circula nas redes. Mas circular depende de roteiro, ritmo e dos primeiros três segundos — não só de boa câmera.',
    resposta:
      'A Brann produz vídeos para redes sociais e campanhas, cobrindo roteiro, direção, gravação e edição com legendas e cortes pensados para retenção.',
    pontos: [
      'Roteiro e direção pensados para o primeiro segundo',
      'Gravação com equipe e equipamento',
      'Edição com cortes, legendas e trilha',
    ],
    secoes: [
      {
        title: 'Roteiro antes da câmera',
        text: 'Definimos o que o vídeo precisa comunicar, para quem, e qual a primeira frase. Vídeo institucional que começa com a história da empresa perde a audiência antes de chegar ao que interessa. A abertura carrega o peso do resultado.',
      },
      {
        title: 'Gravação sem travar a sua operação',
        text: 'Organizamos a diária para gravar vários conteúdos de uma vez, aproveitando o dia em que a equipe está disponível e o ambiente está preparado. Dirigimos quem vai aparecer, inclusive quem nunca gravou nada.',
      },
      {
        title: 'Edição para o formato certo',
        text: 'Cada plataforma pede um corte, uma duração e um ritmo. Entregamos nos formatos que você vai usar, com legenda — porque boa parte das pessoas assiste sem som — e com a identidade visual da marca aplicada.',
      },
      {
        title: 'Vídeo que vira conteúdo por semanas',
        text: 'Uma gravação bem planejada rende vários cortes. Em vez de um vídeo grande que sai uma vez, a gente estrutura o material para alimentar o calendário de conteúdo ao longo do mês.',
      },
    ],
    paraQuem: [
      'Empresas que querem aparecer em vídeo mas não sabem por onde começar',
      'Marcas que já gravam com o celular e querem subir o nível',
      'Negócios preparando lançamento, campanha ou institucional',
    ],
    faq: [
      {
        q: 'Precisamos aparecer nos vídeos?',
        a: 'Ajuda muito, porque rosto conhecido gera confiança. Mas há formatos que funcionam sem ninguém na frente da câmera: produto, bastidores, animação e motion.',
      },
      {
        q: 'Vocês gravam fora de Tubarão?',
        a: 'Sim, atendemos a região. Deslocamento entra na proposta conforme a distância.',
      },
      {
        q: 'Quantos vídeos saem de uma diária?',
        a: 'Depende do roteiro e das trocas de cenário e figurino. Uma diária bem planejada costuma render material para várias semanas de publicação.',
      },
    ],
  },
  {
    slug: 'seo-estrutural',
    title: 'SEO estrutural',
    heading: 'SEO estrutural: ser encontrado no Google',
    icon: 'ph:magnifying-glass-duotone',
    description:
      'Auditoria e organização técnica do site para o Google e as IAs entenderem e indexarem: estrutura, velocidade, títulos e dados estruturados.',
    intro:
      'SEO estrutural é a parte do SEO que depende de como o site é construído. Antes de pensar em conteúdo e palavra-chave, o site precisa ser rastreável, rápido e compreensível.',
    resposta:
      'O SEO estrutural da Brann cobre auditoria técnica, arquitetura de páginas e URLs, títulos e descrições, dados estruturados, sitemap e velocidade.',
    pontos: [
      'Auditoria técnica do site',
      'Arquitetura de páginas, títulos e descrições',
      'Dados estruturados e velocidade no celular',
    ],
    secoes: [
      {
        title: 'Auditoria: o que está travando',
        text: 'Começamos medindo. Páginas que o Google não consegue indexar, títulos duplicados ou ausentes, imagens sem texto alternativo, site sem sitemap, endereços confusos, velocidade ruim no celular. Sai um diagnóstico com nota por categoria e uma lista do que corrigir primeiro.',
      },
      {
        title: 'Arquitetura de páginas',
        text: 'Um erro comum: colocar tudo em uma página só e usar âncoras. O Google ranqueia páginas, não trechos. Se a sua empresa oferece oito serviços, oito páginas podem ser encontradas; uma página com oito seções é só uma. Reorganizamos a estrutura e os links internos para cada assunto ter o seu lugar.',
      },
      {
        title: 'Dados estruturados',
        text: 'Marcação em JSON-LD dizendo ao buscador o que a página é: empresa, serviço, pessoa, perguntas frequentes. É o que permite resultados mais ricos na busca e o que ajuda os modelos de IA a entenderem a sua empresa como uma entidade, e não como um texto qualquer.',
      },
      {
        title: 'Velocidade e experiência',
        text: 'Core Web Vitals, peso das imagens, fontes, scripts desnecessários. Medimos no celular, que é onde a maior parte das visitas acontece e onde a diferença aparece.',
      },
    ],
    paraQuem: [
      'Sites que existem há tempo e não aparecem em busca nenhuma',
      'Empresas que investem em anúncio mas não têm resultado orgânico',
      'Quem acabou de publicar um site e quer começar com a base certa',
    ],
    faq: [
      {
        q: 'Qual a diferença entre SEO estrutural e SEO de conteúdo?',
        a: 'O estrutural cuida de como o site é feito: código, velocidade, arquitetura e marcação. O de conteúdo cuida do que está escrito e das buscas que você quer atender. O estrutural vem primeiro, porque conteúdo bom em site mal estruturado rende pouco.',
      },
      {
        q: 'Em quanto tempo aparecem resultados de SEO?',
        a: 'Correções técnicas podem ser notadas pelo Google em dias ou semanas. Ganho de posição em buscas disputadas costuma levar meses. SEO é construção, não campanha.',
      },
      {
        q: 'Vocês garantem a primeira posição no Google?',
        a: 'Não, e desconfie de quem garante. Ninguém controla o algoritmo. O que a gente garante é que o site vai estar tecnicamente correto e sem os erros que impedem o ranqueamento.',
      },
      {
        q: 'SEO serve para aparecer no ChatGPT?',
        a: 'Em parte. Os sistemas de IA leem a web e precisam conseguir acessar e entender o site. Liberar os crawlers de IA, usar dados estruturados e escrever respostas diretas aumenta a chance de a sua empresa ser citada.',
      },
    ],
  },
  {
    slug: 'trafego-pago',
    title: 'Tráfego pago',
    heading: 'Tráfego pago: Google Ads e Meta Ads',
    icon: 'ph:cursor-click-duotone',
    description:
      'Campanhas no Google Ads e Meta Ads com públicos, remarketing e medição de conversões, para levar gente interessada até o seu WhatsApp.',
    intro:
      'Tráfego pago é comprar atenção de quem tem chance real de comprar. Funciona quando a campanha, a página de destino e a oferta falam a mesma língua.',
    resposta:
      'A Brann planeja e gerencia campanhas de tráfego pago no Google Ads e no Meta Ads, com definição de público, criativos, remarketing e acompanhamento de conversões.',
    pontos: [
      'Campanhas no Google Ads e no Meta Ads',
      'Públicos, segmentação e remarketing',
      'Medição de conversões e relatórios simples',
    ],
    secoes: [
      {
        title: 'Onde anunciar depende da intenção',
        text: 'No Google a pessoa já está procurando o que você vende — a intenção é alta e o anúncio responde a uma busca. No Meta você interrompe alguém que não estava procurando, então o criativo precisa gerar o interesse. São lógicas diferentes, e misturar as duas é o erro mais caro que a gente vê.',
      },
      {
        title: 'Para onde o clique vai',
        text: 'Campanha boa com página ruim queima verba. Antes de subir anúncio, olhamos o destino: ele responde o que o anúncio prometeu? Carrega rápido no celular? Tem um caminho claro até o contato? Quando não tem, a gente monta a landing page.',
      },
      {
        title: 'Medir para decidir',
        text: 'Configuramos o acompanhamento de conversões para saber quantos contatos vieram de cada campanha, e não só quantos cliques. Sem isso, otimizar anúncio é chute caro.',
      },
      {
        title: 'Relatório em português',
        text: 'Você recebe quanto foi investido, quantos contatos chegaram, quanto custou cada um e o que vamos mudar. Sem painel cheio de métrica que não muda decisão nenhuma.',
      },
    ],
    paraQuem: [
      'Empresas que precisam de contato agora, sem esperar o orgânico maturar',
      'Negócios que já impulsionam post e não sabem se está dando retorno',
      'Lançamentos, promoções e datas sazonais',
    ],
    faq: [
      {
        q: 'Qual o investimento mínimo em anúncios?',
        a: 'Depende do segmento e da concorrência pelo clique na sua região. Na primeira conversa estimamos uma verba inicial realista para o seu caso. A verba de mídia é paga direto às plataformas e é separada do valor da gestão.',
      },
      {
        q: 'Impulsionar post pelo Instagram é a mesma coisa?',
        a: 'Não. O botão de impulsionar é uma versão simplificada, com pouco controle de público, de objetivo e de medição. Campanhas montadas no gerenciador permitem segmentar, testar criativos e medir conversão de verdade.',
      },
      {
        q: 'Em quanto tempo vejo resultado?',
        a: 'Os primeiros cliques aparecem no mesmo dia. Mas as duas ou três primeiras semanas são de aprendizado e ajuste: é quando se descobre qual público e qual criativo rendem.',
      },
      {
        q: 'Vocês cuidam da conta ou criamos a nossa?',
        a: 'A conta de anúncios fica no nome da sua empresa, com nosso acesso de gestão. Assim o histórico e os dados continuam seus, aconteça o que acontecer com a parceria.',
      },
    ],
  },
  {
    slug: 'captacao-de-leads',
    title: 'Captação de leads',
    heading: 'Captação e qualificação de leads',
    icon: 'ph:funnel-duotone',
    description:
      'Funil de captação com formulários, iscas digitais e automação para transformar visitantes em contatos qualificados para o time de vendas.',
    intro:
      'Visita não paga conta. O resultado aparece quando o visitante vira contato, o contato vira conversa e a conversa chega no time de vendas no momento certo.',
    resposta:
      'A captação de leads da Brann estrutura o funil: formulários e iscas para capturar o contato, qualificação para separar quem está pronto e automação para nutrir quem ainda não está.',
    pontos: [
      'Captura e qualificação de leads',
      'Formulários inteligentes e estratégias de conversão',
      'Automação para nutrir cada contato',
    ],
    secoes: [
      {
        title: 'Dar um motivo para deixar o contato',
        text: 'Ninguém preenche formulário por gentileza. Precisa haver troca: um diagnóstico, um orçamento sem compromisso, um material que resolve uma dúvida concreta. Definimos essa oferta junto com você, a partir do que o seu cliente realmente quer saber antes de comprar.',
      },
      {
        title: 'Formulário curto e no lugar certo',
        text: 'Cada campo a mais derruba conversão. Pedimos só o necessário para o primeiro contato e deixamos o resto para a conversa. O formulário fica onde a decisão acontece, não escondido numa página de contato.',
      },
      {
        title: 'Qualificação: nem todo lead é igual',
        text: 'Separar quem está pronto para comprar de quem está pesquisando evita que o time de vendas gaste tempo com quem ainda não vai fechar — e evita que alguém pronto fique esperando. A qualificação pode ser por perguntas no formulário ou pelo comportamento do contato.',
      },
      {
        title: 'Automação para quem ainda não está pronto',
        text: 'Quem não comprou hoje pode comprar em três meses, se a sua marca continuar presente. Sequências de e-mail ou mensagem mantêm esse contato aquecido sem ninguém precisar lembrar de fazer isso manualmente.',
      },
    ],
    paraQuem: [
      'Empresas com ciclo de venda longo, em que o cliente pesquisa antes de decidir',
      'Negócios que recebem visitas no site mas poucos contatos',
      'Times de vendas que recebem contato demais e fecham de menos',
    ],
    faq: [
      {
        q: 'Vocês trabalham com qual CRM?',
        a: 'Trabalhamos com a ferramenta que a sua empresa já usa. Se ainda não houver nenhuma, indicamos uma opção compatível com o tamanho da operação.',
      },
      {
        q: 'Isso funciona para empresa pequena?',
        a: 'Funciona, e geralmente em versão mais simples: uma oferta, um formulário e uma sequência curta de mensagens. Complexidade demais em operação pequena vira automação que ninguém mantém.',
      },
      {
        q: 'Qual a diferença entre captação de leads e tráfego pago?',
        a: 'O tráfego pago traz a pessoa até você. A captação cuida do que acontece depois que ela chega. Os dois juntos rendem mais: anúncio sem funil desperdiça clique, funil sem tráfego fica vazio.',
      },
    ],
  },
  {
    slug: 'ferramentas-digitais',
    title: 'Ferramentas digitais sob medida',
    heading: 'Ferramentas digitais sob medida',
    icon: 'ph:puzzle-piece-duotone',
    description:
      'Desenvolvimento de sistemas, áreas de membros, painéis e plataformas internas quando nenhuma ferramenta pronta resolve o seu problema.',
    intro:
      'Às vezes o que a empresa precisa não existe pronto, ou existe caro demais e cheio do que ela não usa. Nesses casos, a gente desenha e constrói.',
    resposta:
      'A Brann desenvolve ferramentas digitais sob medida: áreas de membros, plataformas de treinamento, painéis de gestão e sistemas internos integrados ao que a empresa já usa.',
    pontos: [
      'Plataforma de vídeos e treinamentos para equipes',
      'Área de membros ou área do cliente',
      'Painéis e sistemas internos',
    ],
    secoes: [
      {
        title: 'Primeiro: isso precisa mesmo ser feito do zero?',
        text: 'Começamos tentando resolver com o que já existe no mercado. Software sob medida tem custo de construção e de manutenção, e só compensa quando o ganho é real — processo que consome horas da equipe, planilha que virou sistema sem querer, ferramenta pronta que não encaixa no seu jeito de trabalhar.',
      },
      {
        title: 'Escopo pequeno, em funcionamento rápido',
        text: 'Projetos grandes demais demoram a entregar valor e mudam de ideia no meio. Preferimos recortar a primeira versão no essencial, colocar em uso e evoluir a partir do que a prática mostrar.',
      },
      {
        title: 'Integrado ao que você já usa',
        text: 'A ferramenta conversa com o site, o CRM, o financeiro ou o que estiver em operação. Sistema que exige redigitar dado que já existe em outro lugar é abandonado em poucos meses.',
      },
      {
        title: 'Entregue com manutenção',
        text: 'Software precisa de atualização, correção e suporte. Isso é combinado desde o início, para o sistema não virar um problema parado no meio da operação.',
      },
    ],
    paraQuem: [
      'Empresas com processo manual que já consome muitas horas por semana',
      'Negócios que precisam entregar conteúdo ou treinamento para clientes e equipes',
      'Operações que vivem em planilhas compartilhadas e já perderam dado por isso',
    ],
    faq: [
      {
        q: 'Quanto custa um sistema sob medida?',
        a: 'Varia muito com o escopo. Por isso o primeiro passo é uma conversa de entendimento, sem custo, para dimensionar o problema antes de falar em valor.',
      },
      {
        q: 'O código fica com a gente?',
        a: 'Sim. A propriedade do que for desenvolvido para a sua empresa é sua, e isso fica registrado em contrato.',
      },
      {
        q: 'Vocês dão suporte depois de entregar?',
        a: 'Damos. Manutenção e evolução entram na proposta desde o começo, com o formato definido conforme a criticidade do sistema para a sua operação.',
      },
    ],
  },
];

export const servicosPorSlug = Object.fromEntries(
  servicos.map((s) => [s.slug, s]),
);
