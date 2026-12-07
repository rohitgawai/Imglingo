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

export interface InvertImageSeoData {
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

export const INVERT_IMAGE_SEO: Record<SupportedLocale, InvertImageSeoData> = {
  en: {
    title: 'Invert Image Colors Online Free — Negative Photo Inverter | Imglingo',
    description:
      'Free online image & color inverter. Convert any photo, JPG, or PNG to negative or reverse negative film colors on desktop or iPhone—mobile-friendly, no ads, lossless PNG.',
    h1: 'Invert Image Colors Online Free',
    subtitle:
      'Instant photo & color inverter for photographic negatives, dark-mode screenshots, and high-contrast OCR binarization. Mobile-friendly on iPhone, Android, and desktop—100% free.',
    badgeText: '100% Free • Mobile-Friendly • Photographic Negative & Binarize • Lossless PNG',
    whySectionTitle: 'Why Choose Imglingo Over Legacy Color Inverters?',
    whySectionSubtitle:
      'Older image inversion tools feel clunky on desktop and nearly unusable on mobile screens. Imglingo gives you a fast, touch-friendly workspace with real-time preview.',
    comparisonHeaders: {
      feature: 'Feature',
      imglingo: 'Imglingo (Modern & Mobile-Ready)',
      competitors: 'Legacy Web Tools',
    },
    comparisonRows: [
      {
        feature: 'Mobile & iPhone Experience',
        imglingo: 'Fully responsive touch UI with clean dropdowns',
        competitors: 'Cramped desktop-only layout on phones',
      },
      {
        feature: 'Live Preview & Controls',
        imglingo: 'Instant real-time canvas preview & Otsu binarization',
        competitors: 'Requires clicking "Execute" & waiting for reload',
      },
      {
        feature: 'Clipboard Paste (Ctrl+V)',
        imglingo: 'Paste screenshots directly from clipboard',
        competitors: 'File upload only',
      },
      {
        feature: 'OCR Text Extraction Handoff',
        imglingo: '1-click Send to OCR after inverting dark scans',
        competitors: 'No OCR integration',
      },
      {
        feature: 'Ads & Privacy',
        imglingo: 'Zero ads; 100% client-side canvas processing',
        competitors: 'Ad-heavy pages; server-side uploads',
      },
    ],
    howToTitle: 'How to Invert an Image or Photo to Negative in 3 Steps',
    howToSteps: [
      {
        title: '1. Upload or Paste (Ctrl+V) Your Photo',
        desc: 'Select any JPG, PNG, WEBP, BMP, or TIFF image from your phone or computer, or paste a screenshot with Ctrl+V.',
      },
      {
        title: '2. Choose Photographic Invert or High-Contrast Binarize',
        desc: 'Use Photographic Invert to turn a photo into a negative (or restore a scanned film negative), or High-Contrast Binarize for crisp black-and-white scans.',
      },
      {
        title: '3. Download Lossless PNG or Send to OCR',
        desc: 'Save your inverted picture as a lossless PNG in one click, or send it straight to our Image to Text OCR tool.',
      },
    ],
    crossLinkNote: 'Inverting a dark screenshot or negative scan to read text?',
    crossLinkLabel: 'Extract Text with Image to Text OCR →',
    faqTitle: 'Invert Image Colors — Frequently Asked Questions',
    faqSubtitle: 'Answers to common questions about inverting photos, JPGs, film negatives, and using iPhone or desktop.',
    faqs: [
      {
        question: 'How can I invert a photo for free?',
        answer:
          'Upload your photo to Imglingo’s free online image inverter. It immediately reverses all RGB colors in your browser and lets you download the lossless PNG with zero fees or watermarks.',
      },
      {
        question: 'How do I invert a negative image back to normal?',
        answer:
          'Upload the scanned film negative or inverted photo in Photographic Invert mode. Inverting a negative image reverses the RGB values back to positive colors automatically.',
      },
      {
        question: 'How do I invert a JPG image?',
        answer:
          'Click Browse Files (or drag and drop your .jpg/.jpeg file) into the dropzone. Imglingo inverts the JPG colors in real time and exports a crisp, lossless PNG.',
      },
      {
        question: 'How can I reverse image colors on iPhone or mobile?',
        answer:
          'Open this page in Safari or Chrome on your iPhone or Android device, tap Upload Image to pick a photo from your library, and download the inverted result—no app needed.',
      },
      {
        question: 'Where can I reverse an image color scheme online without Photoshop?',
        answer:
          'You can invert colors directly in your browser on Imglingo without installing Photoshop or Canva—everything runs locally on your device.',
      },
      {
        question: 'How can I convert a photo to negative?',
        answer:
          'Drop your picture into Imglingo with Photographic Invert selected. Your photo is converted into a classic color negative instantly.',
      },
      {
        question: 'How to invert a negative picture and extract text from it?',
        answer:
          'Switch to High-Contrast Binarize (or use Flip Polarity) to turn white-on-black text into crisp black-on-white, then click Send to OCR to copy the text.',
      },
    ],
  },
  pt: {
    title: 'Inverter Cores de Imagem Online Grátis — Foto Negativa | Imglingo',
    description:
      'Inverter imagem online grátis no celular ou PC. Transforme fotos JPG e PNG em negativo fotográfico ou alto contraste sem Photoshop nem Canva—rápido e sem anúncios.',
    h1: 'Inverter Cores de Imagem Online Grátis',
    subtitle:
      'Converta fotos em negativo ou inverta imagens negativas escaneadas em tempo real. Interface responsiva para celular e PC, sem precisar de Photoshop ou Canva.',
    badgeText: '100% Grátis • Responsivo no Celular • Negativo & Alto Contraste • PNG Sem Perdas',
    whySectionTitle: 'Por que usar o Imglingo em vez de sites antigos de inversão de imagem?',
    whySectionSubtitle:
      'Ferramentas antigas têm visual confuso e quebram na tela do celular. O Imglingo oferece prévia instantânea, visual limpo e funciona perfeitamente no smartphone.',
    comparisonHeaders: {
      feature: 'Recurso',
      imglingo: 'Imglingo (Moderno e Responsivo)',
      competitors: 'Sites Antigos',
    },
    comparisonRows: [
      {
        feature: 'Uso no Celular (iPhone / Android)',
        imglingo: 'Layout 100% responsivo adaptado ao toque',
        competitors: 'Interface apertada e difícil de usar no celular',
      },
      {
        feature: 'Pré-visualização em Tempo Real',
        imglingo: 'Inversão instantânea direto no navegador',
        competitors: 'Exige recarregar ou clicar em processar',
      },
      {
        feature: 'Colar Print (Ctrl+V)',
        imglingo: 'Cole capturas da área de transferência na hora',
        competitors: 'Apenas envio de arquivo',
      },
      {
        feature: 'Binarização para OCR',
        imglingo: 'Envio em 1 clique para extrair texto da imagem',
        competitors: 'Sem integração com OCR',
      },
      {
        feature: 'Anúncios e Privacidade',
        imglingo: 'Zero anúncios; processamento 100% local',
        competitors: 'Cheio de anúncios e upload em servidor',
      },
    ],
    howToTitle: 'Como Inverter Imagem Online em 3 Passos',
    howToSteps: [
      {
        title: '1. Envie sua Foto ou Cole com Ctrl+V',
        desc: 'Carregue qualquer imagem JPG, PNG, WEBP, BMP ou TIFF pelo celular ou PC, ou cole direto com Ctrl+V.',
      },
      {
        title: '2. Escolha Inversão Fotográfica ou Alto Contraste',
        desc: 'Use o modo fotográfico para criar efeito negativo (ou revelar filmes negativos) ou Binarizar para documentos.',
      },
      {
        title: '3. Baixe em PNG ou Envie para OCR',
        desc: 'Salve sua imagem invertida em PNG sem perdas ou clique para extrair o texto automaticamente.',
      },
    ],
    crossLinkNote: 'Inverteu uma imagem escura para conseguir ler ou copiar o texto?',
    crossLinkLabel: 'Extrair Texto com Imagem para Texto (OCR) →',
    faqTitle: 'Inverter Imagem — Perguntas Frequentes (FAQ)',
    faqSubtitle: 'Tire dúvidas sobre como inverter cores de foto, revelar negativo e usar no celular sem Photoshop.',
    faqs: [
      {
        question: 'Como inverter uma foto gratuitamente?',
        answer:
          'Basta enviar sua imagem no Imglingo. As cores RGB são invertidas instantaneamente no navegador e você baixa o PNG sem pagar nada e sem marca d’água.',
      },
      {
        question: 'Como inverter uma imagem negativa de volta ao normal?',
        answer:
          'Envie o negativo escaneado no modo Inversão Fotográfica. A ferramenta inverte todas as cores automaticamente, restaurando a foto positiva.',
      },
      {
        question: 'Como inverter uma imagem JPG?',
        answer:
          'Clique para enviar seu arquivo .jpg/.jpeg ou arraste para a página. O Imglingo inverte as cores na hora e exporta em PNG de alta qualidade.',
      },
      {
        question: 'Como inverter imagem sem Photoshop ou Canva?',
        answer:
          'Você não precisa instalar Photoshop nem pagar plano do Canva: o Imglingo inverte cores e gera fotos negativas diretamente no navegador do PC ou celular.',
      },
      {
        question: 'Como inverter cores de uma foto no iPhone ou Android?',
        answer:
          'Abra esta página no navegador do celular, toque em Carregar Imagem, escolha a foto da galeria e baixe o resultado invertido em segundos.',
      },
      {
        question: 'Como transformar uma foto em negativo?',
        answer:
          'Selecione sua foto com o modo Inversão Fotográfica ativo; ela é convertida para negativo fotográfico imediatamente.',
      },
      {
        question: 'Como inverter uma imagem escura para extrair texto?',
        answer:
          'Ative o modo Alto Contraste (Binarizar) e use Inverter Polaridade para deixar o texto preto no fundo branco, depois clique em Enviar para OCR.',
      },
    ],
  },
  es: {
    title: 'Invertir Colores de Imagen Online Gratis — Foto Negativa | Imglingo',
    description:
      'Invertir imagen y colores online gratis en móvil o PC. Pasa fotos JPG y PNG a negativo o recupera negativos escaneados al instante—responsive, sin anuncios y sin registro.',
    h1: 'Invertir Colores de Imagen Online Gratis',
    subtitle:
      'Convierte cualquier foto en negativo o invierte negativos escaneados en tiempo real. Diseño rápido y adaptable a móvil, iPhone y ordenador—100% gratis.',
    badgeText: '100% Gratis • Adaptado a Móvil • Negativo y Alto Contraste • PNG Sin Pérdidas',
    whySectionTitle: '¿Por qué elegir Imglingo frente a herramientas antiguas para invertir imágenes?',
    whySectionSubtitle:
      'Muchos inversores de color tienen una interfaz anticuada y difícil de usar en el móvil. Imglingo ofrece vista previa en tiempo real y controles limpios en cualquier pantalla.',
    comparisonHeaders: {
      feature: 'Característica',
      imglingo: 'Imglingo (Moderno y Móvil)',
      competitors: 'Webs Clásicas',
    },
    comparisonRows: [
      {
        feature: 'Experiencia en Móvil e iPhone',
        imglingo: 'Diseño 100% responsive cómodo en pantallas táctiles',
        competitors: 'Interfaz de escritorio incómoda en móvil',
      },
      {
        feature: 'Vista Previa Instantánea',
        imglingo: 'Inversión de color en tiempo real en el navegador',
        competitors: 'Obliga a pulsar procesar y esperar recarga',
      },
      {
        feature: 'Pegar Captura (Ctrl+V)',
        imglingo: 'Pega imágenes directo desde el portapapeles',
        competitors: 'Solo subida de archivo',
      },
      {
        feature: 'Conexión con OCR',
        imglingo: 'Envío en 1 clic a Imagen a Texto (OCR)',
        competitors: 'Sin soporte OCR',
      },
      {
        feature: 'Anuncios y Privacidad',
        imglingo: 'Cero anuncios; procesamiento local sin subir archivos',
        competitors: 'Publicidad y subida a servidores',
      },
    ],
    howToTitle: 'Cómo Invertir una Imagen Online en 3 Pasos',
    howToSteps: [
      {
        title: '1. Sube tu Foto o Pega con Ctrl+V',
        desc: 'Elige cualquier imagen JPG, PNG, WEBP, BMP o TIFF desde tu móvil u ordenador, o pega una captura con Ctrl+V.',
      },
      {
        title: '2. Elige Inversión Fotográfica o Alto Contraste',
        desc: 'Usa Inversión Fotográfica para pasar a negativo (o revelar negativos) o Binarizar para documentos claros.',
      },
      {
        title: '3. Descarga en PNG Sin Pérdidas o Envía a OCR',
        desc: 'Guarda tu imagen invertida al instante o envíala directamente al extractor de texto.',
      },
    ],
    crossLinkNote: '¿Invertiste una captura en modo oscuro para poder extraer el texto?',
    crossLinkLabel: 'Extraer Texto con Imagen a Texto (OCR) →',
    faqTitle: 'Invertir Imagen — Preguntas Frecuentes',
    faqSubtitle: 'Dudas habituales sobre cómo invertir colores, crear negativos y usar la herramienta desde móvil o PC.',
    faqs: [
      {
        question: '¿Cómo puedo invertir una foto gratis?',
        answer:
          'Sube tu foto en Imglingo. La herramienta invierte los colores RGB al instante en tu navegador y te permite descargar el PNG gratis y sin marca de agua.',
      },
      {
        question: '¿Cómo invierto una imagen negativa para verla normal?',
        answer:
          'Carga tu negativo escaneado en modo Inversión Fotográfica. Al invertir los colores del negativo, se restaura la imagen positiva original.',
      },
      {
        question: '¿Cómo invertir una imagen JPG?',
        answer:
          'Pulsa para subir tu archivo .jpg/.jpeg o arrástralo al área de carga. Imglingo invierte los colores en tiempo real y descarga un PNG sin pérdida.',
      },
      {
        question: '¿Cómo invertir los colores de una imagen en iPhone o Android?',
        answer:
          'Abre esta web desde Safari o Chrome en tu móvil, selecciona la imagen desde tu galería y descarga el resultado invertido al momento sin instalar apps.',
      },
      {
        question: '¿Dónde puedo invertir una imagen online sin Photoshop?',
        answer:
          'Directamente en Imglingo desde cualquier navegador web, sin descargar programas ni registrarte.',
      },
      {
        question: '¿Cómo convertir una foto a negativo?',
        answer:
          'Sube la fotografía con el modo Inversión Fotográfica activo y se transformará en un negativo fotográfico de inmediato.',
      },
      {
        question: '¿Cómo invertir una imagen oscura para leer o copiar texto?',
        answer:
          'Cambia a Alto Contraste (Binarizar) y usa Invertir Polaridad para obtener texto negro sobre fondo blanco, luego pulsa Enviar a OCR.',
      },
    ],
  },
  ko: {
    title: '이미지 색상 반전 사이트 — 네거티브 필름 반전 & 고대비 무료 변환 | Imglingo',
    description:
      '모바일·PC 모두 편한 무료 이미지 색상 반전 사이트. 사진 네거티브 변환, 필름 반전 복원, OCR용 고대비 이진화를 광고와 가입 없이 브라우저에서 즉시 처리하세요.',
    h1: '이미지 색상 반전 사이트 (네거티브·고대비)',
    subtitle:
      '사진을 네거티브 필름 색상으로 반전하거나 스캔한 네거티브 이미지를 원본으로 복원하세요. 모바일·아이폰·PC 완벽 반응형 지원, 광고 없이 100% 무료입니다.',
    badgeText: '100% 무료 • 모바일 완벽 지원 • 네거티브 & 고대비 이진화 • 무손실 PNG',
    whySectionTitle: '기존 색상 반전 사이트보다 Imglingo가 훨씬 편한 이유',
    whySectionSubtitle:
      '기존 웹 도구들은 화면이 복잡하고 모바일에서 버튼이 깨져 쓰기 불편합니다. Imglingo는 터치 친화적인 반응형 UI와 실시간 미리보기를 제공합니다.',
    comparisonHeaders: {
      feature: '기능 비교',
      imglingo: 'Imglingo (반응형·최신 UI)',
      competitors: '기존 반전 사이트',
    },
    comparisonRows: [
      {
        feature: '모바일 · 아이폰 사용성',
        imglingo: '모바일 화면에 최적화된 깔끔한 터치 UI',
        competitors: 'PC 전용 레이아웃으로 모바일에서 불편',
      },
      {
        feature: '실시간 캔버스 미리보기',
        imglingo: '업로드 즉시 실시간 색상 반전 및 임계값 조절',
        competitors: '매번 변환 버튼을 눌러야 결과 확인 가능',
      },
      {
        feature: '클립보드 붙여넣기 (Ctrl+V)',
        imglingo: '화면 캡처 후 Ctrl+V로 바로 반전',
        competitors: '파일 업로드만 지원',
      },
      {
        feature: 'OCR 텍스트 추출 연동',
        imglingo: '어두운 문서 반전 후 1클릭 OCR 바로 보내기',
        competitors: 'OCR 연동 없음',
      },
      {
        feature: '광고 및 개인정보 보안',
        imglingo: '광고 없음, 100% 브라우저 로컬 처리',
        competitors: '광고 다수 및 서버 업로드',
      },
    ],
    howToTitle: '3단계로 이미지 색상 반전하는 방법',
    howToSteps: [
      {
        title: '1. 이미지 업로드 또는 Ctrl+V 붙여넣기',
        desc: '모바일이나 PC에서 JPG, PNG, WEBP, BMP, TIFF 파일을 선택하거나 캡처 이미지를 Ctrl+V로 붙여넣으세요.',
      },
      {
        title: '2. 네거티브 반전 또는 고대비 이진화 선택',
        desc: '사진 색상을 뒤집거나 필름 네거티브를 복원하려면 사진 반전을, 문서 스캔 선명도를 높이려면 고대비 이진화를 선택하세요.',
      },
      {
        title: '3. 무손실 PNG 저장 또는 OCR 추출',
        desc: '반전된 이미지를 무손실 PNG로 바로 다운로드하거나 OCR로 보내 글자를 추출하세요.',
      },
    ],
    crossLinkNote: '어두운 캡처나 반전된 문서에서 글자를 추출하려고 하시나요?',
    crossLinkLabel: '이미지 텍스트 추출기 (OCR)로 바로 보내기 →',
    faqTitle: '이미지 색상 반전 — 자주 묻는 질문 (FAQ)',
    faqSubtitle: '사진 네거티브 반전, JPG 색상 반전, 모바일 사용법에 대한 자주 묻는 질문입니다.',
    faqs: [
      {
        question: '사진 색상을 무료로 반전하려면 어떻게 해야 하나요?',
        answer:
          'Imglingo 이미지 반전 페이지에 사진을 업로드하면 브라우저에서 즉시 RGB 색상이 반전되며, 워터마크 없이 무료로 PNG를 다운로드할 수 있습니다.',
      },
      {
        question: '네거티브(반전) 이미지를 원래 색상으로 되돌리려면 어떻게 하나요?',
        answer:
          '사진 반전 모드에서 스캔한 네거티브 필름 이미지를 업로드하면 RGB 색상이 반전되어 자동으로 원래의 긍정(Positive) 사진 색상으로 복원됩니다.',
      },
      {
        question: 'JPG 이미지도 색상 반전이 가능한가요?',
        answer:
          '네. .jpg/.jpeg 파일을 업로드하거나 드래그하면 실시간으로 색상이 반전되며, 화질 저하 없는 무손실 PNG로 저장할 수 있습니다.',
      },
      {
        question: '포토샵 없이 아이폰이나 모바일에서도 이미지 반전이 되나요?',
        answer:
          '네. 아이폰 사파리나 안드로이드 크롬에서 이 페이지에 접속해 사진을 선택하면 앱 설치 없이 바로 색상을 반전해 저장할 수 있습니다.',
      },
      {
        question: '온라인에서 설치 없이 이미지 반전할 수 있는 사이트가 있나요?',
        answer:
          'Imglingo는 별도 프로그램 설치나 회원가입 없이 웹 브라우저에서 100% 로컬로 이미지 색상 반전과 고대비 이진화를 제공합니다.',
      },
      {
        question: '일반 사진을 네거티브 필름처럼 변환하려면 어떻게 하나요?',
        answer:
          '사진 반전 모드가 선택된 상태에서 이미지를 올리면 즉시 네거티브 필름 색감으로 변환됩니다.',
      },
      {
        question: '어두운 배경의 흰 글씨 이미지를 반전해서 텍스트를 추출할 수 있나요?',
        answer:
          '네. 고대비 이진화 모드와 극성 반전(Flip)으로 흰 바탕에 검은 글씨로 바꾼 뒤 OCR로 보내기 버튼을 누르면 글자가 훨씬 정확하게 인식됩니다.',
      },
    ],
  },
};

export function getInvertImageJsonLd(locale: SupportedLocale, canonicalUrl: string) {
  const seo = INVERT_IMAGE_SEO[locale];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: seo.h1,
      description: seo.description,
      url: canonicalUrl,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Web',
      inLanguage: locale,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Real-time photographic negative color inversion',
        'High-contrast Otsu OCR binarization with polarity flip',
        'Mobile-responsive touch workspace & Ctrl+V paste',
        'Lossless PNG download & 1-click OCR handoff',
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
