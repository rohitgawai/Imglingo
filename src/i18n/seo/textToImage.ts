import type { SupportedLocale } from '../tools';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ComparisonRow {
  feature: string;
  imglingo: string;
  competitors: string;
}

export interface TextToImageSeoData {
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  badgeText: string;
  whySectionTitle: string;
  whySectionSubtitle: string;
  comparisonHeaders: {
    feature: string;
    imglingo: string;
    competitors: string;
  };
  comparisonRows: ComparisonRow[];
  howToTitle: string;
  howToSteps: { title: string; desc: string }[];
  crossLinkNote: string;
  crossLinkLabel: string;
  faqTitle: string;
  faqSubtitle: string;
  faqs: FaqItem[];
}

export const TEXT_TO_IMAGE_SEO: Record<SupportedLocale, TextToImageSeoData> = {
  en: {
    title: 'Text to Image Converter Online Free — Ultra HD Cards | Imglingo',
    description:
      'Free text to image converter & quote generator. Turn text into Ultra HD PNG cards with gradients, glass themes & social ratios—no watermarks, no ads, no sign-up.',
    h1: 'Text to Image Converter Online Free',
    subtitle:
      'Turn any text, quote, or note into a crisp Ultra HD PNG image. Choose 1:1, 16:9, or 9:16 ratios, glassmorphism themes, and modern gradients—100% free, zero watermarks.',
    badgeText: '100% Free • Ultra HD 1600×1600+ PNG • Zero Watermarks • Instant Export',
    whySectionTitle: 'Why Imglingo Feels Better Than Basic Text to Image Converters',
    whySectionSubtitle:
      'Standard text-to-image tools output plain, low-res text blocks surrounded by ads. Imglingo gives you studio-grade typography and instant clipboard copy.',
    comparisonHeaders: {
      feature: 'Feature',
      imglingo: 'Imglingo (100% Free)',
      competitors: 'Basic Text-to-Image Sites',
    },
    comparisonRows: [
      {
        feature: 'Visual Design & Themes',
        imglingo: 'Dark Glass, Light Glass, Solid themes & curated gradients',
        competitors: 'Plain flat background & dated system fonts',
      },
      {
        feature: 'Export Resolution',
        imglingo: 'Ultra HD (1600×1600+ lossless PNG)',
        competitors: 'Low-resolution or compressed output',
      },
      {
        feature: 'Social Aspect Ratios',
        imglingo: '1:1 Square, 16:9 Social & 9:16 Story presets',
        competitors: 'Fixed box or manual cropping required',
      },
      {
        feature: 'Watermarks, Ads & Sign-up',
        imglingo: 'Zero watermarks, zero ads, no sign-up',
        competitors: 'Banner ads and popups',
      },
      {
        feature: 'One-Click Clipboard Copy',
        imglingo: 'Copy HD image directly to clipboard or download PNG',
        competitors: 'Download only',
      },
    ],
    howToTitle: 'How to Convert Text to Image in 3 Steps',
    howToSteps: [
      {
        title: '1. Type or Paste Your Text & Author',
        desc: 'Enter your quote, announcement, or snippet and optional attribution—or click Random Quote for instant inspiration.',
      },
      {
        title: '2. Pick Aspect Ratio, Gradient & Card Theme',
        desc: 'Select 1:1 (Instagram/LinkedIn), 16:9 (Twitter/X), or 9:16 (Stories/Reels), then customize the backdrop gradient, glass theme, and font size.',
      },
      {
        title: '3. Download Ultra HD PNG or Copy to Clipboard',
        desc: 'Export a crisp, watermark-free PNG immediately or copy the rendered image directly to your clipboard.',
      },
    ],
    crossLinkNote: 'Want to do the reverse and extract text from an image?',
    crossLinkLabel: 'Try Image to Text Converter →',
    faqTitle: 'Text to Image Converter — Frequently Asked Questions',
    faqSubtitle: 'Common questions about turning text into high-resolution images online for free.',
    faqs: [
      {
        question: 'How does this free text to image converter work?',
        answer:
          'Imglingo renders your text locally on an HTML5 Ultra HD canvas inside your browser. There is no server upload or AI distortion—your typography stays razor-sharp and 100% private.',
      },
      {
        question: 'Is this an AI text to image generator?',
        answer:
          'No—and that is intentional. Unlike AI image generators that garble spelling and warp letters, Imglingo uses deterministic typography rendering so every word, punctuation mark, and attribution is 100% accurate.',
      },
      {
        question: 'Can I convert text to JPG or PNG without watermarks?',
        answer:
          'Yes. Every export is a clean, watermark-free Ultra HD PNG (which preserves sharp text edges far better than compressed JPGs) ready for Instagram, X/Twitter, LinkedIn, or presentations.',
      },
      {
        question: 'What social media aspect ratios are supported?',
        answer:
          'You can switch with one click between 1:1 Square (Instagram & LinkedIn posts), 16:9 Social (X/Twitter & blog headers), and 9:16 Story (Instagram Stories, Reels & TikTok).',
      },
      {
        question: 'Do I need to create an account or pay to remove branding?',
        answer:
          'No. Imglingo is 100% free with no sign-up, no watermarks, no ads, and unlimited exports.',
      },
      {
        question: 'Can I copy the generated image directly without saving a file?',
        answer:
          'Yes. Click Copy Image next to the download button to copy the Ultra HD PNG straight to your clipboard and paste it into Slack, Notion, X, or LinkedIn.',
      },
    ],
  },
  pt: {
    title: 'Texto para Imagem Online Grátis — Cartões HD | Imglingo',
    description:
      'Conversor de texto para imagem grátis. Transforme textos e citações em imagens PNG Ultra HD com gradientes modernos e formatos sociais—sem marca d’água e sem anúncios.',
    h1: 'Conversor de Texto para Imagem Online Grátis',
    subtitle:
      'Transforme qualquer texto ou citação em uma imagem PNG Ultra HD com tipografia elegante, temas Glass e proporções 1:1, 16:9 e 9:16—100% grátis e sem marca d’água.',
    badgeText: '100% Grátis • PNG Ultra HD 1600×1600+ • Sem Marca d’Água • Instantâneo',
    whySectionTitle: 'Por que o Imglingo é melhor que conversores comuns de texto para imagem?',
    whySectionSubtitle:
      'Sites tradicionais geram imagens simples e sem estilo no meio de anúncios. O Imglingo entrega design moderno estilo Ray.so pronto para redes sociais.',
    comparisonHeaders: {
      feature: 'Recurso',
      imglingo: 'Imglingo (100% Grátis)',
      competitors: 'Conversores Básicos',
    },
    comparisonRows: [
      {
        feature: 'Design e Temas',
        imglingo: 'Dark Glass, Light Glass, Sólido e gradientes modernos',
        competitors: 'Fundo simples e fontes padrão sem estilo',
      },
      {
        feature: 'Resolução de Exportação',
        imglingo: 'Ultra HD (PNG sem perdas 1600×1600+)',
        competitors: 'Baixa resolução ou compressão borrada',
      },
      {
        feature: 'Proporções para Redes Sociais',
        imglingo: '1:1 Quadrado, 16:9 Social e 9:16 Stories',
        competitors: 'Tamanho único sem predefinições',
      },
      {
        feature: 'Marca d’Água e Anúncios',
        imglingo: 'Zero marca d’água, zero anúncios, sem cadastro',
        competitors: 'Anúncios e pop-ups na tela',
      },
      {
        feature: 'Copiar para Área de Transferência',
        imglingo: 'Copie a imagem HD com 1 clique ou baixe PNG',
        competitors: 'Apenas download de arquivo',
      },
    ],
    howToTitle: 'Como Converter Texto para Imagem em 3 Passos',
    howToSteps: [
      {
        title: '1. Digite ou Cole seu Texto e Autor',
        desc: 'Escreva sua frase, citação ou aviso e o nome do autor—ou clique em Citação Aleatória para testar na hora.',
      },
      {
        title: '2. Escolha Proporção, Gradiente e Tema',
        desc: 'Alterne entre 1:1 (Instagram/LinkedIn), 16:9 (X/Twitter) ou 9:16 (Stories/Reels) e ajuste o gradiente, tema e tamanho da fonte.',
      },
      {
        title: '3. Baixe em PNG Ultra HD ou Copie a Imagem',
        desc: 'Faça o download instantâneo sem marca d’água ou copie a imagem diretamente para colar em qualquer lugar.',
      },
    ],
    crossLinkNote: 'Quer fazer o caminho inverso e copiar texto de imagem?',
    crossLinkLabel: 'Usar Conversor de Imagem para Texto →',
    faqTitle: 'Texto para Imagem — Perguntas Frequentes (FAQ)',
    faqSubtitle: 'Dúvidas comuns sobre como criar imagens com texto em alta resolução gratuitamente.',
    faqs: [
      {
        question: 'Como funciona o conversor de texto para imagem do Imglingo?',
        answer:
          'Seu texto é renderizado localmente em um canvas Ultra HD dentro do seu navegador. Não há envio para servidores, garantindo nitidez máxima e privacidade total.',
      },
      {
        question: 'Esta ferramenta usa IA que pode errar as letras?',
        answer:
          'Não. Diferente de geradores de imagem por IA que distorcem palavras, o Imglingo usa renderização tipográfica exata para que cada letra e acento em português fique perfeito.',
      },
      {
        question: 'Posso baixar a imagem sem marca d’água e sem cadastro?',
        answer:
          'Sim. Todas as imagens são exportadas em PNG Ultra HD totalmente limpas, sem marca d’água, sem anúncios e sem precisar criar conta.',
      },
      {
        question: 'Quais formatos de redes sociais são compatíveis?',
        answer:
          'Você pode escolher 1:1 Quadrado (feed do Instagram e LinkedIn), 16:9 Social (X/Twitter e blogs) ou 9:16 Story (Instagram Stories, Reels e TikTok).',
      },
      {
        question: 'Posso copiar a imagem gerada direto para a área de transferência?',
        answer:
          'Sim! Clique em Copiar Imagem para colar o cartão diretamente no WhatsApp Web, Slack, Notion, X ou LinkedIn sem precisar salvar o arquivo antes.',
      },
    ],
  },
  es: {
    title: 'Convertir Texto a Imagen Online Gratis — Tarjetas HD | Imglingo',
    description:
      'Conversor de texto a imagen gratis. Crea tarjetas PNG Ultra HD con tu texto, gradientes modernos y formatos para redes sociales—sin marca de agua, anuncios ni registro.',
    h1: 'Convertir Texto a Imagen Online Gratis',
    subtitle:
      'Convierte cualquier texto o cita en una imagen PNG Ultra HD con diseño editorial, temas Glass y formatos 1:1, 16:9 y 9:16—100% gratis y sin marca de agua.',
    badgeText: '100% Gratis • PNG Ultra HD 1600×1600+ • Sin Marca de Agua • Instantáneo',
    whySectionTitle: '¿Por qué Imglingo se siente mejor que otros conversores de texto a imagen?',
    whySectionSubtitle:
      'Otras webs generan cuadros de texto simples entre anuncios. Imglingo ofrece tipografía moderna estilo Ray.so y copia directa al portapapeles.',
    comparisonHeaders: {
      feature: 'Característica',
      imglingo: 'Imglingo (100% Gratis)',
      competitors: 'Conversores Básicos',
    },
    comparisonRows: [
      {
        feature: 'Diseño y Temas',
        imglingo: 'Dark Glass, Light Glass, Sólido y gradientes modernos',
        competitors: 'Fondo plano básico y fuentes genéricas',
      },
      {
        feature: 'Resolución de Descarga',
        imglingo: 'Ultra HD (PNG sin pérdida 1600×1600+)',
        competitors: 'Baja resolución o compresión borrosa',
      },
      {
        feature: 'Formatos para Redes',
        imglingo: '1:1 Cuadrado, 16:9 Social y 9:16 Story',
        competitors: 'Tamaño fijo sin ajustes sociales',
      },
      {
        feature: 'Marca de Agua y Anuncios',
        imglingo: 'Cero marcas de agua, cero anuncios, sin registro',
        competitors: 'Anuncios invasivos en la página',
      },
      {
        feature: 'Copiar al Portapapeles',
        imglingo: 'Copia la imagen HD en 1 clic o descarga PNG',
        competitors: 'Solo descarga manual',
      },
    ],
    howToTitle: 'Cómo Pasar de Texto a Imagen en 3 Pasos',
    howToSteps: [
      {
        title: '1. Escribe o Pega tu Texto y Autor',
        desc: 'Introduce tu cita, mensaje o apunte y el autor opcional, o pulsa Cita Aleatoria para probar al instante.',
      },
      {
        title: '2. Elige Proporción, Gradiente y Tema',
        desc: 'Selecciona 1:1 (Instagram/LinkedIn), 16:9 (X/Twitter) o 9:16 (Stories/Reels) y personaliza el fondo, tema y tamaño de letra.',
      },
      {
        title: '3. Descarga en PNG Ultra HD o Copia la Imagen',
        desc: 'Descarga tu imagen sin marca de agua al instante o cópiala directamente al portapapeles.',
      },
    ],
    crossLinkNote: '¿Necesitas hacer lo contrario y pasar de imagen a texto o foto a texto?',
    crossLinkLabel: 'Ir a Imagen a Texto Gratis →',
    faqTitle: 'Texto a Imagen — Preguntas Frecuentes',
    faqSubtitle: 'Resuelve dudas sobre cómo añadir texto a imagen y crear tarjetas HD gratis.',
    faqs: [
      {
        question: '¿Cómo funciona este conversor de texto a imagen online?',
        answer:
          'Imglingo dibuja tu texto localmente en un lienzo Ultra HD dentro de tu navegador. No sube datos a servidores y mantiene bordes tipográficos perfectamente nítidos.',
      },
      {
        question: '¿Es un generador de texto a imagen con IA que deforma las letras?',
        answer:
          'No. A diferencia de las IA que distorsionan palabras y tildes, Imglingo renderiza tipografía exacta para que cada palabra en español se vea perfecta.',
      },
      {
        question: '¿Puedo descargar las imágenes sin marca de agua ni registro?',
        answer:
          'Sí, 100% gratis. Todas las descargas son PNG Ultra HD limpias, sin marcas de agua, sin anuncios y sin necesidad de crear cuenta.',
      },
      {
        question: '¿Qué tamaños para redes sociales incluye?',
        answer:
          'Incluye formatos con un clic para 1:1 Cuadrado (Instagram y LinkedIn), 16:9 Social (X/Twitter y blogs) y 9:16 Story (Stories, Reels y TikTok).',
      },
      {
        question: '¿Puedo copiar la imagen directamente sin descargarla?',
        answer:
          'Sí. Usa el botón Copiar Imagen para pegarla al instante en WhatsApp, Slack, Notion, X o LinkedIn.',
      },
    ],
  },
  ko: {
    title: '텍스트 이미지 변환 사이트 — 고화질 글자 이미지 무료 만들기 | Imglingo',
    description:
      '무료 텍스트를 이미지로 변환하는 사이트. 감각적인 그라디언트와 글래스 테마로 Ultra HD PNG 글자 이미지를 워터마크·광고·가입 없이 즉시 제작하세요.',
    h1: '텍스트 이미지 변환 — 글자 이미지 무료 만들기',
    subtitle:
      '문구나 인용구를 선명한 Ultra HD PNG 이미지로 변환하세요. 1:1, 16:9, 9:16 SNS 비율과 모던 그라디언트를 100% 무료·무워터마크로 제공합니다.',
    badgeText: '100% 무료 • Ultra HD 1600×1600+ PNG • 워터마크 없음 • 즉시 저장',
    whySectionTitle: '일반 텍스트 이미지 변환 사이트보다 Imglingo가 더 나은 이유',
    whySectionSubtitle:
      '기존 사이트들은 투박한 기본 폰트와 광고로 가득합니다. Imglingo는 Ray.so 스타일의 세련된 타이포그래피와 원클릭 클립보드 복사를 제공합니다.',
    comparisonHeaders: {
      feature: '기능 비교',
      imglingo: 'Imglingo (100% 무료)',
      competitors: '일반 텍스트 이미지 사이트',
    },
    comparisonRows: [
      {
        feature: '디자인 및 테마',
        imglingo: '다크/라이트 글래스, 솔리드 테마 및 고급 그라디언트',
        competitors: '단순 단색 배경과 투박한 기본 글꼴',
      },
      {
        feature: '저장 해상도',
        imglingo: 'Ultra HD (1600×1600+ 무손실 PNG)',
        competitors: '저해상도 또는 흐릿한 압축 이미지',
      },
      {
        feature: 'SNS 맞춤 비율',
        imglingo: '1:1 정사각형, 16:9 와이드, 9:16 스토리 지원',
        competitors: '고정 크기만 지원',
      },
      {
        feature: '워터마크 · 광고 · 가입',
        imglingo: '워터마크 없음, 광고 없음, 회원가입 불필요',
        competitors: '배너 광고 및 팝업 다수',
      },
      {
        feature: '클립보드 이미지 복사',
        imglingo: 'PNG 다운로드 및 클립보드 즉시 복사 지원',
        competitors: '파일 다운로드만 가능',
      },
    ],
    howToTitle: '텍스트를 이미지로 변환하는 3단계 방법',
    howToSteps: [
      {
        title: '1. 텍스트 및 출처(작성자) 입력',
        desc: '이미지로 만들고 싶은 글자나 명언, 공지 문구를 입력하세요. 랜덤 명언 버튼으로 바로 테스트할 수도 있습니다.',
      },
      {
        title: '2. 화면 비율, 그라디언트 및 카드 테마 선택',
        desc: '1:1(인스타그램/링크드인), 16:9(X/블로그), 9:16(스토리/릴스) 중 원하는 비율과 배경 스타일, 글자 크기를 조절하세요.',
      },
      {
        title: '3. Ultra HD PNG 다운로드 또는 클립보드 복사',
        desc: '워터마크 없는 고화질 PNG 파일로 저장하거나 이미지 복사 버튼으로 바로 붙여넣기 하세요.',
      },
    ],
    crossLinkNote: '반대로 이미지 속 글자를 텍스트로 추출하고 싶으신가요?',
    crossLinkLabel: '이미지 텍스트 추출기 (OCR) 바로가기 →',
    faqTitle: '텍스트 이미지 변환 — 자주 묻는 질문 (FAQ)',
    faqSubtitle: '글자 이미지 만들기 및 고화질 PNG 저장에 대한 궁금증을 확인해 보세요.',
    faqs: [
      {
        question: '텍스트 이미지 변환기는 어떤 방식으로 작동하나요?',
        answer:
          '입력한 텍스트를 브라우저 내 Ultra HD HTML5 캔버스에서 즉시 렌더링합니다. 서버로 전송되지 않아 개인정보가 안전하며 글자가 깨지지 않습니다.',
      },
      {
        question: 'AI 이미지 생성기처럼 한글이나 글자가 깨지지 않나요?',
        answer:
          '네, AI 방식이 아닌 정밀 타이포그래피 렌더링 엔진을 사용하므로 한글, 영문, 특수문자 모두 오타나 왜곡 없이 선명하게 출력됩니다.',
      },
      {
        question: '워터마크나 회원가입 없이 정말 무료인가요?',
        answer:
          '네. 로고 워터마크, 광고, 횟수 제한, 회원가입 없이 누구나 100% 무료로 고화질 글자 이미지를 만들 수 있습니다.',
      },
      {
        question: '어떤 SNS 이미지 비율을 지원하나요?',
        answer:
          '인스타그램·링크드인용 1:1 정사각형, X(트위터)·블로그용 16:9 비율, 인스타그램 스토리·릴스·쇼츠용 9:16 비율을 원클릭으로 지원합니다.',
      },
      {
        question: '파일 저장 없이 바로 메신저나 문서에 붙여넣을 수 있나요?',
        answer:
          '네. 다운로드 버튼 옆의 이미지 복사 버튼을 누르면 고화질 PNG가 클립보드에 복사되어 카카오톡, 슬랙, 노션 등에 바로 붙여넣을 수 있습니다.',
      },
    ],
  },
};

export function getTextToImageJsonLd(locale: SupportedLocale, canonicalUrl: string) {
  const seo = TEXT_TO_IMAGE_SEO[locale];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: seo.h1,
      description: seo.description,
      url: canonicalUrl,
      applicationCategory: 'DesignApplication',
      operatingSystem: 'Web',
      inLanguage: locale,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Ultra HD 1600x1600+ PNG export',
        '1:1, 16:9, and 9:16 social aspect ratios',
        'Glassmorphism & solid card themes with modern gradients',
        'One-click copy image to clipboard',
        'Zero watermarks, zero ads, no sign-up',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: seo.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];
}
