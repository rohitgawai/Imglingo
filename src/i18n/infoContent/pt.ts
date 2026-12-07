import type { LocaleInfoContent } from './types';

export const PT_INFO_CONTENT: LocaleInfoContent = {
  lastUpdatedLabel: 'Última atualização',
  homeBreadcrumb: 'Início',
  relatedPagesTitle: 'Mais Informações e Páginas Legais',

  about: {
    sections: [
      {
        heading: 'Nossa Missão: Ferramentas de Documentos Rápidas e Privadas',
        paragraphs: [
          'O Imglingo foi criado para resolver uma frustração comum com utilitários online atuais: tarefas simples como extrair texto de uma captura de tela, gerar um QR Code estático ou unir imagens em PDF não deveriam exigir o envio de arquivos privados para servidores remotos, criação de contas ou assinaturas surpresa.',
          'Cada ferramenta do Imglingo roda diretamente no seu navegador usando bibliotecas determinísticas de código aberto em WebAssembly (WASM) e JavaScript. Quando você carrega uma fatura, recibo, anotação manuscrita ou foto, os pixels permanecem estritamente na memória do seu dispositivo e nunca são transmitidos para um servidor externo.',
        ],
        callout: {
          title: 'Arquitetura 100% Client-Side',
          body: 'Como todo o processamento acontece na sua própria CPU dentro da sandbox do navegador, o Imglingo opera sem servidores de processamento de arquivos, sem filas de upload e sem risco de vazamentos na nuvem.',
        },
      },
      {
        heading: 'Por Que o Processamento Determinístico 100% Sem IA Importa',
        paragraphs: [
          'Muitas ferramentas modernas roteiam até tarefas simples por APIs caras de IA generativa, introduzindo alucinações imprevisíveis, filas lentas e limites que forçam planos pagos. O Imglingo segue uma abordagem diferente, baseada em motores determinísticos de visão computacional e documentos.',
        ],
        bullets: [
          'Tesseract v5 e Pré-processamento OpenCV: Impulsionam Imagem para Texto (OCR), Manuscrito para Texto e Tradutor de Imagens com normalização de contraste, binarização adaptativa e exportação de tabelas para Texto Simples, Markdown, HTML, CSV e DOCX.',
          'Inpainting Telea e Camadas Editáveis: Nosso Tradutor de Imagens reconstrói fundos limpos atrás do texto detectado antes de renderizar camadas editáveis de texto traduzido.',
          'Motores QR Estáticos Vetoriais e Raster: Com qrcode e jsQR, o Gerador de QR Code cria códigos permanentes que nunca expiram (URL, Wi-Fi, vCard, Texto, E-mail, SMS) sem rastreamento de redirecionamentos.',
          'Pipelines PDF e Canvas no Navegador: Alimentados por pdf-lib e HTML5 Canvas para montagem de PDF sem perdas, inversão de negativos fotográficos, binarização de alto contraste e cartões de citação.',
        ],
      },
      {
        heading: 'Nossas 8 Utilidades Principais',
        paragraphs: [
          'O Imglingo reúne oito ferramentas focadas para estudantes, desenvolvedores, pesquisadores, designers e profissionais de escritório em inglês, espanhol, português e coreano:',
        ],
        bullets: [
          'Imagem para Texto (OCR) — Extraia texto limpo e tabelas estruturadas de capturas, digitalizações e documentos em mais de 100 idiomas.',
          'Tradutor de Imagens — Detecte texto em imagens, restaure o fundo de forma limpa e edite as traduções.',
          'Gerador de QR Code — Crie QR Codes estáticos vitalícios com cores personalizadas, logotipos centrais, molduras e exportação em SVG vetorial ou PNG HD.',
          'Leitor de QR Code — Decodifique QR Codes instantaneamente a partir de imagens enviadas, área de transferência ou câmera ao vivo.',
          'Inverter Imagem e Binarizar — Converta negativos fotográficos ou aplique limiarização de Otsu para preparar digitalizações para OCR.',
          'Imagem para PDF — Combine várias imagens em documentos PDF prontos para impressão com tamanhos e margens personalizados.',
          'Manuscrito para Texto — Pré-processe anotações manuscritas e quadros brancos com filtros dedicados para um OCR mais limpo.',
          'Texto para Imagem de Citação — Crie gráficos tipográficos nítidos e compartilháveis com paletas e proporções selecionadas.',
        ],
      },
      {
        heading: 'Sustentável e Gratuito para Sempre',
        paragraphs: [
          'Ao eliminar custos de GPU e armazenamento em servidor, o Imglingo pode permanecer totalmente gratuito sem trancar formatos essenciais como CSV, Markdown, DOCX ou SVG atrás de paywalls. A operação e manutenção do site são sustentadas por publicidade não intrusiva e feedback da comunidade.',
          'Se tiver sugestões de novas ferramentas ou melhorias, fale conosco pela página de Contato.',
        ],
      },
    ],
  },

  privacy: {
    sections: [
      {
        heading: '1. Visão Geral e Compromisso com a Privacidade',
        paragraphs: [
          'No Imglingo (acessível em https://imglingo.com), proteger sua privacidade é a base da nossa arquitetura de software. Diferente dos conversores em nuvem tradicionais, o Imglingo é construído como uma aplicação web client-side.',
          'Esta Política de Privacidade explica quais informações são (e não são) coletadas quando você visita o Imglingo, como o armazenamento local do navegador é usado e como funcionam serviços de terceiros como o Google AdSense.',
        ],
        callout: {
          title: 'Zero Uploads de Arquivos',
          body: 'Imagens, PDFs, dados de QR Code e documentos processados nas ferramentas do Imglingo nunca são enviados, armazenados ou inspecionados por servidores do Imglingo. Tudo ocorre localmente no seu navegador.',
        },
      },
      {
        heading: '2. Arquivos e Conteúdo Processados por Você',
        paragraphs: [
          'Quando você usa nossas ferramentas de OCR, Tradutor de Imagens, Imagem para PDF, Gerador ou Leitor de QR Code, Inversão de Imagem ou Citações, seus arquivos são lidos diretamente pelo navegador usando APIs web padrão (FileReader, Canvas, WebAssembly).',
          'Não recebemos, registramos, retemos ou temos acesso a nenhuma imagem, documento digitalizado, senha Wi-Fi codificada em QR Code ou texto extraído.',
        ],
      },
      {
        heading: '3. Armazenamento Local do Navegador (localStorage)',
        paragraphs: [
          'Para maior praticidade, o Imglingo oferece um painel opcional de Histórico Recente que armazena trechos recentes de OCR ou resumos de QR Codes gerados no localStorage do seu navegador. Esses dados ficam exclusivamente no seu próprio dispositivo.',
          'Você pode apagar seu histórico local a qualquer momento usando o botão "Limpar Histórico" no painel de Histórico ou limpando os dados do site no navegador.',
        ],
      },
      {
        heading: '4. Dados Técnicos Coletados Automaticamente',
        paragraphs: [
          'Como a maioria dos sites padrão, nossa infraestrutura de hospedagem e CDN pode registrar automaticamente metadados técnicos básicos não identificáveis em logs de acesso, tais como:',
        ],
        bullets: [
          'Endereço IP (usado transitoriamente para segurança, controle de taxa e proteção contra DDoS)',
          'Tipo de navegador, sistema operacional e categoria de tela do dispositivo',
          'URL de referência, caminho da página solicitada e data/hora de acesso',
          'Cabeçalho de idioma preferido usado para roteamento',
        ],
      },
      {
        heading: '5. Cookies e Publicidade de Terceiros (Google AdSense)',
        paragraphs: [
          'O Imglingo pode exibir anúncios fornecidos pelo Google AdSense e redes de publicidade certificadas para manter nossas ferramentas 100% gratuitas. Fornecedores terceiros, incluindo o Google, usam cookies (como o cookie DART da DoubleClick) para veicular anúncios com base nas visitas anteriores do usuário a este site ou a outros sites na Internet.',
          'O uso de cookies de publicidade pelo Google permite que ele e seus parceiros exibam anúncios relevantes. Você pode desativar a publicidade personalizada a qualquer momento acessando as Configurações de Anúncios do Google (https://adssettings.google.com) ou www.aboutads.info/choices.',
          'Para mais detalhes sobre como os cookies funcionam no Imglingo, consulte nossa Política de Cookies.',
        ],
      },
      {
        heading: '6. Seus Direitos de Privacidade (LGPD, GDPR e CCPA/CPRA)',
        paragraphs: [
          'Dependendo da sua jurisdição — incluindo residentes no Brasil (LGPD), Espaço Econômico Europeu (GDPR), Reino Unido e Califórnia (CCPA) — você tem direitos sobre dados pessoais, incluindo acesso, correção, exclusão, restrição de tratamento e recusa de publicidade personalizada.',
          'Como o Imglingo não mantém contas de usuário nem armazena arquivos enviados, mantemos o mínimo ou nenhum dado pessoal sobre visitantes. Se você entrar em contato por e-mail, usaremos seu endereço apenas para responder à sua solicitação.',
        ],
      },
      {
        heading: '7. Privacidade de Crianças',
        paragraphs: [
          'O Imglingo é um site de utilidades de público geral e não é direcionado a crianças menores de 13 anos (ou 16 anos em jurisdições aplicáveis). Não coletamos intencionalmente informações pessoais de crianças.',
        ],
      },
      {
        heading: '8. Alterações e Contato',
        paragraphs: [
          'Podemos atualizar esta Política de Privacidade periodicamente para refletir melhorias ou requisitos legais. Qualquer atualização será publicada nesta página com a data de "Última atualização" revisada. Para dúvidas sobre privacidade, escreva para privacy@imglingo.com.',
        ],
      },
    ],
  },

  terms: {
    sections: [
      {
        heading: '1. Aceitação dos Termos',
        paragraphs: [
          'Ao acessar ou usar o Imglingo (https://imglingo.com), você concorda em cumprir estes Termos de Serviço e nossa Política de Privacidade. Se não concordar com qualquer parte destes termos, interrompa o uso do site.',
        ],
      },
      {
        heading: '2. Descrição do Serviço e Licença Gratuita',
        paragraphs: [
          'O Imglingo fornece utilitários visuais e de documentos gratuitos no navegador, incluindo extração de texto OCR, tradução de imagens, geração e leitura de QR Codes, conversão de imagem para PDF, inversão de imagens e geração de citações.',
          'Concedemos a você uma licença não exclusiva, revogável e mundial para usar essas ferramentas para fins pessoais, educacionais ou comerciais gratuitamente, sujeita à conformidade com estes Termos.',
        ],
      },
      {
        heading: '3. Propriedade do Seu Conteúdo e Resultados',
        paragraphs: [
          'Como todo o processamento ocorre localmente no seu dispositivo, o Imglingo não reivindica propriedade nem direitos sobre imagens, PDFs, textos extraídos, traduções ou QR Codes que você processar ou exportar.',
          'Você mantém 100% da propriedade e total responsabilidade pelo conteúdo processado e pelos arquivos gerados.',
        ],
      },
      {
        heading: '4. Uso Aceitável',
        paragraphs: [
          'Ao utilizar o Imglingo, você concorda em não:',
        ],
        bullets: [
          'Usar o site ou suas ferramentas para qualquer finalidade ilegal, fraudulenta ou maliciosa, incluindo a geração de QR Codes enganosos ou de phishing.',
          'Tentar interromper, fazer raspagem excessiva (scraping), engenharia reversa ou sobrecarregar nossa infraestrutura de hospedagem estática ou CDN.',
          'Contornar cabeçalhos de segurança, limites de taxa ou mecanismos de integridade publicitária.',
          'Processar material protegido por direitos autorais em violação às leis aplicáveis.',
        ],
      },
      {
        heading: '5. Bibliotecas de Terceiros e Links Externos',
        paragraphs: [
          'O Imglingo integra bibliotecas de código aberto (como Tesseract.js, OpenCV, pdf-lib, jsQR e qrcode) e pode exibir anúncios de terceiros ou links para sites externos. Não somos responsáveis pelo conteúdo, disponibilidade ou práticas de privacidade desses sites.',
        ],
      },
      {
        heading: '6. Isenção de Garantias e Limitação de Responsabilidade',
        paragraphs: [
          'O Imglingo é fornecido "NO ESTADO EM QUE SE ENCONTRA" e "CONFORME DISPONIBILIDADE", sem garantias de qualquer tipo, expressas ou implícitas. Embora busquemos alta precisão, não garantimos disponibilidade ininterrupta ou resultados isentos de erros em OCR, tradução ou conversão.',
          'Na extensão máxima permitida por lei, o Imglingo e seus mantenedores não serão responsáveis por danos indiretos, incidentais, especiais, consequenciais ou perda de dados decorrentes do uso do site.',
        ],
      },
      {
        heading: '7. Modificações no Serviço e nos Termos',
        paragraphs: [
          'Reservamo-nos o direito de modificar, suspender ou atualizar qualquer ferramenta ou estes Termos de Serviço a qualquer momento sem aviso prévio. O uso contínuo do Imglingo após a publicação das alterações constitui aceitação dos termos revisados.',
        ],
      },
    ],
  },

  disclaimer: {
    sections: [
      {
        heading: '1. Aviso Geral',
        paragraphs: [
          'As ferramentas, guias e informações fornecidos no Imglingo (https://imglingo.com) destinam-se exclusivamente a fins gerais de produtividade, educação e utilidade. Embora trabalhemos para manter cada ferramenta rápida e confiável, o Imglingo não oferece garantias quanto à precisão absoluta ou adequação para fluxos críticos.',
        ],
      },
      {
        heading: '2. Precisão de OCR e Tradução',
        paragraphs: [
          'Nossos utilitários Imagem para Texto (OCR), Manuscrito para Texto e Tradutor de Imagens dependem de reconhecimento óptico de caracteres local (Tesseract v5) e algoritmos determinísticos de imagem. A qualidade do resultado depende fortemente da resolução original, iluminação, inclinação, legibilidade da fonte e contraste.',
          'Sempre revise e confira textos extraídos, tabelas, arquivos CSV, DOCX e traduções antes de utilizá-los em registros jurídicos, médicos, financeiros, acadêmicos ou oficiais.',
        ],
      },
      {
        heading: '3. Teste e Verificação de QR Codes Antes da Impressão',
        paragraphs: [
          'Nosso Gerador de QR Code cria códigos estáticos localmente no seu navegador. Antes de imprimir QR Codes em produtos físicos, embalagens, sinalização ou materiais de marketing, você é o único responsável por escanear e testar o arquivo PNG ou SVG gerado em vários dispositivos e condições de iluminação — especialmente ao usar cores personalizadas ou logotipos centrais.',
        ],
      },
      {
        heading: '4. Sem Aconselhamento Profissional',
        paragraphs: [
          'Nada no Imglingo constitui aconselhamento jurídico, financeiro, médico ou técnico profissional. Qualquer confiança depositada nos resultados das ferramentas deste site é inteiramente por sua conta e risco.',
        ],
      },
      {
        heading: '5. Links Externos e Publicidade',
        paragraphs: [
          'O Imglingo pode conter links para recursos externos ou exibir anúncios de terceiros (incluindo o Google AdSense). A inclusão de um anúncio ou link externo não implica endosso pelo Imglingo.',
        ],
      },
    ],
  },

  cookies: {
    sections: [
      {
        heading: '1. O Que São Cookies e Armazenamento Local?',
        paragraphs: [
          'Cookies são pequenos arquivos de texto armazenados pelo navegador quando você visita sites. Aplicações web modernas também usam localStorage — um armazenamento chave-valor no cliente que guarda preferências ou histórico no seu próprio dispositivo sem enviar dados ao servidor a cada requisição.',
        ],
      },
      {
        heading: '2. Como o Imglingo Usa o Armazenamento Local',
        paragraphs: [
          'O Imglingo em si não define cookies invasivos de rastreamento próprio. Usamos o localStorage estritamente para recursos opcionais de conveniência controlados pelo usuário:',
        ],
        bullets: [
          'Painel de Histórico Recente: Salva trechos recentes de OCR ou resumos de QR Codes gerados localmente no navegador para que você possa copiá-los novamente.',
          'Preferências de Interface: Lembra seleções básicas de interface durante sua sessão ativa no navegador.',
        ],
      },
      {
        heading: '3. Cookies de Terceiros e Publicidade (Google AdSense)',
        paragraphs: [
          'Para manter todos os utilitários do Imglingo gratuitos sem paywalls, podemos trabalhar com o Google AdSense e outros parceiros de publicidade. Esses parceiros podem gravar e ler cookies no seu navegador ou usar web beacons para coletar informações não pessoais para exibição de anúncios, limite de frequência, prevenção a fraudes e personalização.',
        ],
        bullets: [
          'Cookies Essenciais / de Segurança: Usados por provedores de CDN e hospedagem para proteção contra abuso automatizado e entrega rápida.',
          'Cookies de Publicidade (Google): Usados pelo Google para exibir anúncios com base em visitas anteriores ao Imglingo ou a outros sites.',
        ],
      },
      {
        heading: '4. Como Gerenciar ou Desativar Cookies',
        paragraphs: [
          'Você tem controle total sobre cookies e armazenamento local no seu navegador:',
        ],
        bullets: [
          'Configurações do Navegador: Você pode bloquear, restringir ou excluir cookies e dados do site a qualquer momento no Chrome, Firefox, Safari ou Edge.',
          'Desativar Personalização de Anúncios do Google: Acesse https://adssettings.google.com para gerenciar ou desativar anúncios personalizados.',
          'Ferramentas de Opt-Out da Indústria: Acesse https://www.aboutads.info/choices ou https://www.youronlinechoices.eu para gerenciar preferências de anúncios baseados em interesses.',
        ],
      },
    ],
  },

  contact: {
    introSections: [
      {
        heading: 'Como Podemos Ajudar?',
        paragraphs: [
          'Lemos todas as mensagens enviadas pelos usuários do Imglingo. Seja para relatar um detalhe na formatação de OCR, sugerir uma nova ferramenta local, tirar dúvidas sobre compatibilidade de navegador ou enviar solicitações de privacidade e publicidade, entre em contato pelos canais abaixo.',
          'Normalmente respondemos a todas as mensagens em 24 a 48 horas úteis.',
        ],
      },
    ],
    channels: [
      {
        label: 'Suporte Geral e Relato de Bugs',
        email: 'support@imglingo.com',
        description: 'Problemas com ferramentas, sugestões de recursos, compatibilidade de navegadores e feedback.',
      },
      {
        label: 'Privacidade, Jurídico e Conformidade',
        email: 'privacy@imglingo.com',
        description: 'Solicitações LGPD/GDPR/CCPA, avisos DMCA, consultas de AdSense/publicidade e assuntos legais.',
      },
    ],
    form: {
      heading: 'Enviar uma Mensagem',
      subtitle: 'Preencha o formulário abaixo para abrir um e-mail pronto no seu aplicativo de e-mail ou copiar sua mensagem formatada.',
      nameLabel: 'Seu Nome',
      namePlaceholder: 'Alex Rivera',
      emailLabel: 'E-mail',
      emailPlaceholder: 'voce@exemplo.com',
      topicLabel: 'Assunto',
      topics: [
        { value: 'bug', label: 'Relato de Bug / Problema em Ferramenta' },
        { value: 'feature', label: 'Sugestão de Recurso' },
        { value: 'privacy', label: 'Dúvida de Privacidade ou Jurídica' },
        { value: 'ads', label: 'Publicidade / Parceria' },
        { value: 'other', label: 'Dúvida Geral' },
      ],
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Descreva sua dúvida, navegador/sistema operacional ou sugestão...',
      submitLabel: 'Abrir no App de E-mail',
      copyFallbackLabel: 'Copiar Mensagem',
      requiredNote: 'Campos obrigatórios estão marcados com *',
      errors: {
        nameRequired: 'Por favor, informe seu nome.',
        emailInvalid: 'Por favor, informe um endereço de e-mail válido.',
        messageTooShort: 'Por favor, escreva uma mensagem com pelo menos 10 caracteres.',
      },
      successTitle: 'Pronto para enviar!',
      successBody:
        'Seu aplicativo de e-mail deve abrir com a mensagem endereçada a support@imglingo.com. Se não abrir automaticamente, clique em "Copiar Mensagem" e envie diretamente.',
      copiedFeedback: 'Copiado para a área de transferência!',
    },
    faqHeading: 'Respostas Rápidas Antes de Escrever',
    faqs: [
      {
        question: 'Minhas imagens ou documentos ficam salvos nos servidores de vocês?',
        answer:
          'Não. Todas as ferramentas do Imglingo rodam 100% localmente no navegador usando WebAssembly e HTML5 Canvas. Não podemos recuperar nem visualizar nenhum arquivo que você processou porque ele nunca sai do seu dispositivo.',
      },
      {
        question: 'Por que o Leitor de QR Code pede permissão da câmera?',
        answer:
          'A leitura ao vivo exige acesso à câmera do navegador (`getUserMedia`). Os quadros de vídeo são analisados localmente em memória pelo jsQR e nunca são gravados ou transmitidos. Você também pode enviar ou colar uma imagem sem permitir o uso da câmera.',
      },
      {
        question: 'Como apago meu Histórico Recente?',
        answer:
          'Clique no botão de Histórico e selecione "Limpar Histórico". Isso apaga imediatamente os registros salvos no localStorage do seu navegador.',
      },
      {
        question: 'Posso usar as ferramentas e os QR Codes gerados comercialmente?',
        answer:
          'Sim. Todas as ferramentas são gratuitas para uso pessoal e comercial, e os QR Codes estáticos gerados no Imglingo nunca expiram nem possuem taxas de redirecionamento.',
      },
    ],
  },
};
