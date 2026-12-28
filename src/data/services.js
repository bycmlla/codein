/*
 * Serviços da Vexo — um card na home e uma página para cada um.
 * `summary` aparece no card e como introdução da página;
 * `items` lista o detalhamento do serviço na página.
 */
export const services = [
  {
    slug: 'sites',
    number: '01',
    icon: 'globe',
    title: 'Desenvolvimento de Sites',
    summary:
      'Criamos sites institucionais, landing pages e portais com design moderno, navegação intuitiva, alto desempenho e otimização para mecanismos de busca (SEO).',
    seoTitle: 'Desenvolvimento de Sites | Vexo Tecnologia',
    seoDescription:
      'Sites institucionais, landing pages e portais com design moderno, navegação intuitiva, alto desempenho e otimização para SEO.',
    items: [
      {
        title: 'Criação de sites',
        description:
          'Criamos sites institucionais, profissionais e páginas de apresentação de serviços, com visual moderno, navegação intuitiva e adaptação para computadores e celulares.',
      },
    ],
  },
  {
    slug: 'sistemas',
    number: '02',
    icon: 'layers',
    title: 'Sistemas Sob Medida',
    summary:
      'Desenvolvemos sistemas personalizados e ERPs para facilitar a gestão da sua empresa, desde o controle financeiro e estoque até vendas, produção e ordens de serviço.',
    seoTitle: 'Sistemas e ERPs Sob Medida | Vexo Tecnologia',
    seoDescription:
      'Sistemas personalizados e ERPs para a gestão da sua empresa: controle financeiro, estoque, vendas, produção e ordens de serviço.',
    items: [
      {
        title: 'Sistemas e ERPs sob medida',
        description:
          'Desenvolvemos sistemas personalizados para organizar e facilitar a gestão do seu negócio, como controle financeiro, estoque, vendas, ordens de serviço, produção e outras necessidades da sua operação.',
      },
    ],
  },
  {
    slug: 'suporte-ti',
    number: '03',
    icon: 'support',
    title: 'Suporte e Infraestrutura de TI',
    summary:
      'Oferecemos suporte técnico, manutenção de computadores, configuração de redes, e-mails corporativos e acompanhamento de TI para sua empresa.',
    seoTitle: 'Suporte e Infraestrutura de TI | Vexo Tecnologia',
    seoDescription:
      'Suporte técnico e manutenção, redes e conectividade, e-mails e ferramentas corporativas e suporte contínuo de TI para empresas.',
    items: [
      {
        title: 'Suporte técnico e manutenção',
        description:
          'Diagnóstico de problemas, configuração de computadores e notebooks, instalação de programas, ajustes de desempenho e manutenção básica de equipamentos.',
      },
      {
        title: 'Redes e conectividade',
        description:
          'Configuração de redes locais, Wi-Fi, roteadores, compartilhamento de arquivos, impressoras e solução de problemas de conexão.',
      },
      {
        title: 'E-mails e ferramentas corporativas',
        description:
          'Configuração e migração de e-mails profissionais, orientação de uso e suporte às ferramentas utilizadas pela empresa.',
      },
      {
        title: 'Suporte contínuo para empresas',
        description:
          'Atendimento técnico remoto ou presencial, manutenção preventiva e acompanhamento das necessidades de TI, conforme o serviço contratado.',
      },
    ],
  },
  {
    slug: 'aplicativos',
    number: '04',
    icon: 'phone',
    title: 'Desenvolvimento de Aplicativos',
    summary:
      'Criamos aplicativos nativos para iOS e Android, desenvolvidos de acordo com as necessidades da sua empresa ou para transformar sua ideia em um produto digital.',
    seoTitle: 'Desenvolvimento de Aplicativos iOS e Android | Vexo Tecnologia',
    seoDescription:
      'Aplicativos nativos para iOS e Android, feitos para as necessidades da sua empresa ou para transformar sua ideia em um produto digital.',
    items: [
      {
        title: 'Aplicativos para iOS e Android',
        description:
          'Desenvolvemos aplicativos móveis nativos para atender às necessidades da sua empresa ou transformar sua ideia em um produto digital.',
      },
    ],
  },
  {
    slug: 'automacoes',
    number: '05',
    icon: 'workflow',
    title: 'Automações e Integrações',
    summary:
      'Automatizamos tarefas repetitivas e conectamos sistemas, plataformas e APIs para integrar informações, reduzir o trabalho manual e facilitar sua rotina.',
    seoTitle: 'Automação de Processos e Integração de Sistemas | Vexo Tecnologia',
    seoDescription:
      'Automação de tarefas repetitivas e integração de sistemas, plataformas e APIs para reduzir o trabalho manual e evitar retrabalho.',
    items: [
      {
        title: 'Automação de processos',
        description:
          'Automatizamos tarefas repetitivas e rotinas de trabalho, reduzindo a necessidade de processos manuais e facilitando o dia a dia.',
      },
      {
        title: 'Integração de sistemas e APIs',
        description:
          'Conectamos diferentes sistemas e plataformas para que as informações possam ser compartilhadas automaticamente, evitando retrabalho e processos duplicados.',
      },
    ],
  },
  {
    slug: 'presenca-digital',
    number: '06',
    icon: 'megaphone',
    title: 'Presença e Divulgação Digital',
    summary:
      'Ajudamos sua empresa a ser encontrada na internet, com configuração do Perfil da Empresa no Google e gestão de campanhas de tráfego pago.',
    seoTitle: 'Presença e Divulgação Digital | Vexo Tecnologia',
    seoDescription:
      'Criação e configuração do Perfil da Empresa no Google (Google Meu Negócio) e gestão de campanhas de tráfego pago.',
    items: [
      {
        title: 'Perfil da Empresa no Google (Google Meu Negócio)',
        description:
          'Criamos e configuramos o perfil da sua empresa no Google, organizando informações como endereço, horário de funcionamento, telefone, fotos e serviços para facilitar que os clientes encontrem seu negócio.',
      },
      {
        title: 'Gestão de tráfego pago',
        description:
          'Planejamos e gerenciamos anúncios para divulgar seus produtos ou serviços, alcançar potenciais clientes e atrair mais visitantes para seus canais digitais.',
      },
    ],
  },
  {
    slug: 'business-intelligence',
    number: '07',
    icon: 'analytics',
    title: 'Business Intelligence e Dashboards',
    summary:
      'Desenvolvemos dashboards interativos em Power BI, integrando dados de diferentes fontes para acompanhar indicadores de desempenho, analisar resultados e facilitar a tomada de decisões estratégicas.',
    seoTitle: 'Business Intelligence e Dashboards em Power BI | Vexo Tecnologia',
    seoDescription:
      'Dashboards personalizados em Power BI para centralizar informações, automatizar relatórios e acompanhar os principais indicadores da sua empresa.',
  },
  {
    slug: 'inteligencia-artificial',
    number: '08',
    icon: 'ai',
    title: 'Inteligência Artificial para Empresas',
    summary:
      'Integramos inteligência artificial aos seus sistemas e processos para automatizar atendimentos, analisar informações e facilitar tarefas do dia a dia.',
    seoTitle: 'Inteligência Artificial para Empresas | Vexo Tecnologia',
    seoDescription:
      'Integração de inteligência artificial a sistemas e processos para automatizar atendimentos, analisar informações e apoiar o dia a dia.',
    items: [
      {
        title: 'Inteligência Artificial para empresas',
        description:
          'Integramos recursos de IA a sistemas e processos existentes, permitindo automatizar atendimentos, analisar informações e apoiar tarefas do dia a dia.',
      },
    ],
  },
]

/* Endereços antigos (antes da divisão em sete serviços) → novos, para não quebrar links */
export const serviceRedirects = {
  'desenvolvimento-de-software': '/#servicos',
  'suporte-de-ti': '/servicos/suporte-ti',
}

export const servicePath = (slug) => `/servicos/${slug}`

export const findService = (slug) => services.find((s) => s.slug === slug)
