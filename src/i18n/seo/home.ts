import type { SupportedLocale } from '../tools';
import { getToolsForLocale } from '../tools';
import { getToolUrl } from '../utils';

export interface HomeComparisonRow {
  feature: string;
  competitors: string;
  imglingo: string;
}

export interface HomePillar {
  title: string;
  desc: string;
}

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export interface HomeSeoData {
  title: string;
  description: string;
  hero: {
    badge: string;
    h1: string;
    subtitle: string;
    searchPlaceholder: string;
  };
  categories: {
    all: string;
    vision: string;
    document: string;
    utility: string;
  };
  comparison: {
    title: string;
    subtitle: string;
    headers: {
      feature: string;
      competitors: string;
      imglingo: string;
    };
    rows: HomeComparisonRow[];
  };
  pillarsTitle: string;
  pillarsSubtitle: string;
  pillars: HomePillar[];
  faqTitle: string;
  faqSubtitle: string;
  faqs: HomeFaqItem[];
}

export const HOME_SEO: Record<SupportedLocale, HomeSeoData> = {
  en: {
    title: 'Imglingo — Free Private Image, OCR, PDF & QR Tools',
    description:
      'Free client-side image and document tools in your browser. Extract text & tables (OCR), translate images, convert images to PDF, create lifetime QR codes, and more with zero uploads.',
    hero: {
      badge: '100% Client-Side • Zero Uploads • Free Forever',
      h1: 'Fast, private image and document tools',
      subtitle:
        'Extract text, translate images, build PDFs, and create lifetime QR codes directly in your browser—no sign-up, no watermarks.',
      searchPlaceholder: 'Search tools (OCR, PDF, QR, Translate...)',
    },
    categories: {
      all: 'All',
      vision: 'Image & Text Tools',
      document: 'PDF & Quote Tools',
      utility: 'QR & Color Tools',
    },
    comparison: {
      title: 'Built to run in your browser',
      subtitle:
        'Everything processes locally on your device—no file uploads, no account walls, and no usage limits.',
      headers: {
        feature: 'Feature',
        competitors: 'Typical Online Tools',
        imglingo: 'Imglingo',
      },
      rows: [
        {
          feature: 'File Privacy',
          competitors: 'Uploaded to remote servers',
          imglingo: 'Processed locally in browser',
        },
        {
          feature: 'Table & Document Exports',
          competitors: 'Paid tier required',
          imglingo: 'Free Markdown, HTML, CSV, DOCX',
        },
        {
          feature: 'QR Codes',
          competitors: 'Dynamic redirects that can expire',
          imglingo: 'Static codes that never expire',
        },
        {
          feature: 'Speed & Offline Use',
          competitors: 'Server queues & upload delays',
          imglingo: 'Instant WebAssembly execution',
        },
        {
          feature: 'Account & Limits',
          competitors: 'Daily caps or sign-up prompts',
          imglingo: 'No sign-up, no limits',
        },
      ],
    },
    pillarsTitle: 'Why Professionals Switch to Imglingo',
    pillarsSubtitle:
      'Deterministic WebAssembly engines deliver predictable results without cloud latency or privacy trade-offs.',
    pillars: [
      {
        title: '1. Zero-Upload Browser Privacy',
        desc: 'Your images, scanned documents, and PDFs never leave your device. All OCR, inpainting, and image processing run locally in memory.',
      },
      {
        title: '2. Deterministic Non-AI Precision',
        desc: 'Powered by Tesseract v5, OpenCV, and pdf-lib for exact text extraction, crisp vector QR codes, and distortion-free typography.',
      },
      {
        title: '3. Free Pro Formats Without Paywalls',
        desc: 'Export structured OCR tables to Markdown, CSV, HTML, or DOCX, and download Ultra HD PNGs or SVG QR codes with zero watermarks.',
      },
    ],
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Everything you need to know about Imglingo’s browser-based image and document tools.',
    faqs: [
      {
        question: 'Are my images and documents uploaded to a server?',
        answer:
          'No. Every tool on Imglingo runs 100% client-side in your browser using WebAssembly and HTML5 Canvas. Your files never leave your device.',
      },
      {
        question: 'Is Imglingo completely free without watermarks or daily limits?',
        answer:
          'Yes. All 8 tools—including OCR table exports (CSV, Markdown, DOCX), Image to PDF, and HD quote cards—are 100% free with no sign-up, no ads, and no watermarks.',
      },
      {
        question: 'Do the generated QR codes ever expire?',
        answer:
          'Never. Imglingo creates 100% static QR codes that encode your URL, Wi-Fi, or vCard data directly without any middleman redirect servers.',
      },
      {
        question: 'What languages does the Image to Text (OCR) tool support?',
        answer:
          'The OCR engine supports 100+ languages including English, Spanish, Portuguese, Korean, Japanese, Chinese, Hindi, Arabic, French, and German.',
      },
      {
        question: 'Does Imglingo work on mobile phones and tablets?',
        answer:
          'Yes. All tools are responsive and work smoothly in modern mobile browsers on iOS and Android, including camera capture for OCR and QR scanning.',
      },
    ],
  },
  es: {
    title: 'Imglingo — Herramientas Gratis de Imagen, OCR, PDF y QR en tu Navegador',
    description:
      'Herramientas gratuitas y privadas en tu navegador: OCR de imagen a texto y tablas, traductor de imágenes, imagen a PDF, códigos QR estáticos de por vida y más sin subir archivos.',
    hero: {
      badge: '100% Local • Sin Subidas • Gratis para Siempre',
      h1: 'Herramientas rápidas y privadas para imágenes y documentos',
      subtitle:
        'Extrae texto, traduce imágenes, crea PDFs y genera códigos QR permanentes directamente en tu navegador, sin registros ni marcas de agua.',
      searchPlaceholder: 'Buscar herramientas (OCR, PDF, QR, Traducir...)',
    },
    categories: {
      all: 'Todas',
      vision: 'Imagen y Texto',
      document: 'PDF y Citas',
      utility: 'QR y Color',
    },
    comparison: {
      title: 'Diseñado para funcionar en tu navegador',
      subtitle:
        'Todo se procesa localmente en tu dispositivo: sin subir archivos, sin cuentas obligatorias y sin límites de uso.',
      headers: {
        feature: 'Característica',
        competitors: 'Herramientas Típicas',
        imglingo: 'Imglingo',
      },
      rows: [
        {
          feature: 'Privacidad de Archivos',
          competitors: 'Subidos a servidores remotos',
          imglingo: 'Procesados localmente en tu navegador',
        },
        {
          feature: 'Exportación de Tablas y Documentos',
          competitors: 'Requiere plan de pago',
          imglingo: 'Markdown, HTML, CSV y DOCX gratis',
        },
        {
          feature: 'Códigos QR',
          competitors: 'Redirecciones dinámicas que caducan',
          imglingo: 'Códigos estáticos que nunca caducan',
        },
        {
          feature: 'Velocidad y Uso Offline',
          competitors: 'Colas de espera y subidas lentas',
          imglingo: 'Ejecución instantánea en WebAssembly',
        },
        {
          feature: 'Cuenta y Límites',
          competitors: 'Límites diarios o registro obligatorio',
          imglingo: 'Sin registro y sin límites',
        },
      ],
    },
    pillarsTitle: 'Por Qué Elegir Imglingo',
    pillarsSubtitle:
      'Motores WebAssembly deterministas que ofrecen precisión inmediata sin latencia en la nube ni riesgos de privacidad.',
    pillars: [
      {
        title: '1. Privacidad Total Sin Subidas',
        desc: 'Tus imágenes, escaneos y PDFs nunca salen de tu dispositivo. Todo el OCR, reconstrucción y edición ocurre en la memoria local.',
      },
      {
        title: '2. Precisión Determinista Sin IA',
        desc: 'Impulsado por Tesseract v5, OpenCV y pdf-lib para extracción exacta de texto, códigos QR vectoriales y tipografía nítida.',
      },
      {
        title: '3. Formatos Profesionales Gratis',
        desc: 'Exporta tablas OCR a Markdown, CSV, HTML o DOCX, y descarga PNGs Ultra HD o códigos QR en SVG sin marcas de agua.',
      },
    ],
    faqTitle: 'Preguntas Frecuentes',
    faqSubtitle: 'Todo lo que necesitas saber sobre las herramientas locales de Imglingo.',
    faqs: [
      {
        question: '¿Se suben mis imágenes o documentos a algún servidor?',
        answer:
          'No. Todas las herramientas de Imglingo funcionan 100% en tu navegador mediante WebAssembly y Canvas. Tus archivos jamás salen de tu dispositivo.',
      },
      {
        question: '¿Imglingo es totalmente gratis y sin marcas de agua?',
        answer:
          'Sí. Las 8 herramientas, incluidas las exportaciones de tablas OCR (CSV, Markdown, DOCX), Imagen a PDF y tarjetas HD, son 100% gratuitas y sin registro.',
      },
      {
        question: '¿Caducan los códigos QR generados?',
        answer:
          'Nunca. Imglingo genera códigos QR 100% estáticos que codifican tus datos directamente sin servidores intermediarios.',
      },
      {
        question: '¿Qué idiomas soporta el extractor de texto OCR?',
        answer:
          'El motor OCR soporta más de 100 idiomas, incluyendo español, inglés, portugués, coreano, japonés, chino, francés y alemán.',
      },
      {
        question: '¿Funciona en teléfonos móviles y tabletas?',
        answer:
          'Sí. Todas las utilidades están adaptadas a pantallas móviles en iOS y Android, incluyendo captura de cámara para OCR y escaneo QR.',
      },
    ],
  },
  pt: {
    title: 'Imglingo — Ferramentas Grátis de Imagem, OCR, PDF e QR no Navegador',
    description:
      'Ferramentas gratuitas e privadas no navegador: OCR de imagem para texto e tabelas, tradutor de imagens, imagem para PDF, QR codes estáticos vitalícios e mais sem uploads.',
    hero: {
      badge: '100% Local • Zero Uploads • Grátis para Sempre',
      h1: 'Ferramentas rápidas e privadas para imagens e documentos',
      subtitle:
        'Extraia texto, traduza imagens, crie PDFs e gere QR codes permanentes diretamente no seu navegador—sem cadastro e sem marcas d’água.',
      searchPlaceholder: 'Buscar ferramentas (OCR, PDF, QR, Traduzir...)',
    },
    categories: {
      all: 'Todas',
      vision: 'Imagem e Texto',
      document: 'PDF e Citações',
      utility: 'QR e Cores',
    },
    comparison: {
      title: 'Feito para rodar no seu navegador',
      subtitle:
        'Tudo é processado localmente no seu dispositivo—sem envio de arquivos, sem contas obrigatórias e sem limites de uso.',
      headers: {
        feature: 'Recurso',
        competitors: 'Sites Comuns',
        imglingo: 'Imglingo',
      },
      rows: [
        {
          feature: 'Privacidade dos Arquivos',
          competitors: 'Enviados para servidores externos',
          imglingo: 'Processados localmente no navegador',
        },
        {
          feature: 'Exportação de Tabelas e Documentos',
          competitors: 'Exige plano pago',
          imglingo: 'Markdown, HTML, CSV e DOCX grátis',
        },
        {
          feature: 'Códigos QR',
          competitors: 'Links dinâmicos que podem expirar',
          imglingo: 'Códigos estáticos que nunca expiram',
        },
        {
          feature: 'Velocidade e Uso Offline',
          competitors: 'Filas de servidor e demora no upload',
          imglingo: 'Execução instantânea em WebAssembly',
        },
        {
          feature: 'Conta e Limites',
          competitors: 'Limites diários ou cadastro obrigatório',
          imglingo: 'Sem cadastro, sem limites',
        },
      ],
    },
    pillarsTitle: 'Por Que Escolher o Imglingo',
    pillarsSubtitle:
      'Motores WebAssembly determinísticos oferecem precisão imediata sem latência na nuvem ou riscos à privacidade.',
    pillars: [
      {
        title: '1. Privacidade Total Sem Uploads',
        desc: 'Suas imagens, documentos digitalizados e PDFs nunca saem do seu aparelho. Todo OCR e edição acontece localmente na memória.',
      },
      {
        title: '2. Precisão Determinística Sem IA',
        desc: 'Com Tesseract v5, OpenCV e pdf-lib para extração exata de texto, QR codes vetoriais nítidos e tipografia sem distorções.',
      },
      {
        title: '3. Formatos Profissionais Grátis',
        desc: 'Exporte tabelas OCR para Markdown, CSV, HTML ou DOCX e baixe PNGs Ultra HD ou QR codes em SVG sem marcas d’água.',
      },
    ],
    faqTitle: 'Perguntas Frequentes',
    faqSubtitle: 'Tudo o que você precisa saber sobre as ferramentas locais do Imglingo.',
    faqs: [
      {
        question: 'Minhas imagens e documentos são enviados para algum servidor?',
        answer:
          'Não. Todas as ferramentas do Imglingo rodam 100% no seu navegador usando WebAssembly e Canvas. Seus arquivos nunca saem do dispositivo.',
      },
      {
        question: 'O Imglingo é realmente gratuito e sem marcas d’água?',
        answer:
          'Sim. Todas as 8 ferramentas—incluindo exportação de tabelas OCR (CSV, Markdown, DOCX), Imagem para PDF e cartões HD—são 100% grátis e sem login.',
      },
      {
        question: 'Os QR codes gerados expiram algum dia?',
        answer:
          'Nunca. O Imglingo gera QR codes 100% estáticos que gravam seus dados diretamente no código, sem servidores de redirecionamento.',
      },
      {
        question: 'Quais idiomas o OCR (Imagem para Texto) suporta?',
        answer:
          'O motor OCR suporta mais de 100 idiomas, incluindo português, inglês, espanhol, coreano, japonês, chinês, francês e alemão.',
      },
      {
        question: 'Funciona em celulares e tablets?',
        answer:
          'Sim. Todas as ferramentas são responsivas para iOS e Android, com suporte à câmera para OCR e leitura de QR codes.',
      },
    ],
  },
  ko: {
    title: 'Imglingo — 무료 프라이빗 이미지 OCR · PDF · QR 코드 웹 도구',
    description:
      '서버 업로드 없이 브라우저에서 바로 실행되는 무료 이미지·문서 유틸리티. 고성능 OCR 텍스트·표 추출, 이미지 번역, PDF 변환, 평생 무료 정적 QR 코드 생성을 지원합니다.',
    hero: {
      badge: '100% 브라우저 로컬 처리 • 서버 업로드 없음 • 평생 무료',
      h1: '빠르고 안전한 이미지 및 문서 도구',
      subtitle:
        '회원가입이나 워터마크 없이 브라우저에서 바로 글자 추출, 이미지 번역, PDF 병합, 평생 무료 QR 코드 생성을 이용하세요.',
      searchPlaceholder: '도구 검색 (OCR, PDF, QR, 번역...)',
    },
    categories: {
      all: '전체',
      vision: '이미지 · 텍스트',
      document: 'PDF · 인용구 카드',
      utility: 'QR · 색상 반전',
    },
    comparison: {
      title: '브라우저 안에서 완벽하게 동작합니다',
      subtitle:
        '모든 작업이 사용자 기기 내부에서만 처리됩니다. 파일 업로드, 회원가입, 사용 횟수 제한이 전혀 없습니다.',
      headers: {
        feature: '기능',
        competitors: '일반 온라인 도구',
        imglingo: 'Imglingo',
      },
      rows: [
        {
          feature: '파일 보안 및 프라이버시',
          competitors: '외부 서버로 파일 업로드',
          imglingo: '브라우저 로컬 메모리에서 즉시 처리',
        },
        {
          feature: '표 및 문서 내보내기',
          competitors: '유료 결제 필요',
          imglingo: 'Markdown, HTML, CSV, DOCX 무료',
        },
        {
          feature: 'QR 코드',
          competitors: '만료될 수 있는 동적 리다이렉트',
          imglingo: '만료 없는 100% 영구 정적 QR 코드',
        },
        {
          feature: '속도 및 오프라인 지원',
          competitors: '서버 대기열 및 업로드 지연',
          imglingo: 'WebAssembly 기반 즉각 실행',
        },
        {
          feature: '계정 및 사용 제한',
          competitors: '일일 횟수 제한 또는 가입 요구',
          imglingo: '가입 불필요, 무제한 무료',
        },
      ],
    },
    pillarsTitle: 'Imglingo가 선택받는 이유',
    pillarsSubtitle:
      '클라우드 지연이나 개인정보 유출 걱정 없이 결정론적 WebAssembly 엔진으로 정확한 결과를 제공합니다.',
    pillars: [
      {
        title: '1. 서버 업로드 제로 프라이버시',
        desc: '이미지와 스캔 문서, PDF가 외부로 전송되지 않습니다. 모든 OCR과 이미지 처리는 기기 메모리 내에서만 실행됩니다.',
      },
      {
        title: '2. 비(非)AI 기반의 정확한 결과',
        desc: 'Tesseract v5, OpenCV, pdf-lib를 활용해 오타 없는 텍스트 추출, 선명한 벡터 QR 코드, 깨짐 없는 타이포그래피를 구현합니다.',
      },
      {
        title: '3. 유료 결제 없는 전문가용 포맷',
        desc: '추출한 표를 Markdown, CSV, HTML, DOCX로 무료 저장하고, 워터마크 없는 Ultra HD PNG와 SVG QR 코드를 다운로드하세요.',
      },
    ],
    faqTitle: '자주 묻는 질문',
    faqSubtitle: 'Imglingo의 브라우저 기반 이미지·문서 도구에 대해 궁금한 점을 확인하세요.',
    faqs: [
      {
        question: '업로드한 이미지나 문서가 서버에 저장되나요?',
        answer:
          '아니요. Imglingo의 모든 도구는 WebAssembly와 HTML5 Canvas를 통해 브라우저 내에서 100% 로컬로 처리되므로 파일이 기기 밖으로 전송되지 않습니다.',
      },
      {
        question: '워터마크나 일일 사용 제한 없이 정말 무료인가요?',
        answer:
          '네. OCR 표 내보내기(CSV, Markdown, DOCX), 이미지 PDF 변환, 고화질 인용구 카드 등 8가지 도구 모두 회원가입이나 워터마크 없이 무료입니다.',
      },
      {
        question: '생성된 QR 코드는 유효기간이 있나요?',
        answer:
          '없습니다. 중간 리다이렉트 서버를 거치지 않고 URL·와이파이·연락처 정보를 직접 인코딩하는 100% 정적 QR 코드이므로 평생 만료되지 않습니다.',
      },
      {
        question: '이미지 글자 추출(OCR)은 어떤 언어를 지원하나요?',
        answer:
          '한국어, 영어, 일본어, 중국어, 스페인어, 포르투갈어, 독일어, 프랑스어 등 100개 이상의 다국어 인식을 지원합니다.',
      },
      {
        question: '모바일이나 태블릿에서도 사용할 수 있나요?',
        answer:
          '네. iOS와 Android의 최신 모바일 브라우저에 최적화되어 있으며, 카메라 촬영을 통한 OCR 추출과 QR 스캔도 바로 사용할 수 있습니다.',
      },
    ],
  },
};

export function getHomeJsonLd(locale: SupportedLocale, canonicalUrl: string) {
  const seo = HOME_SEO[locale];
  const tools = getToolsForLocale(locale);
  const siteUrl = 'https://imglingo.com';

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'Imglingo',
      url: canonicalUrl,
      inLanguage: locale,
      description: seo.description,
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${siteUrl}/${locale}/?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Imglingo',
      url: siteUrl,
      logo: `${siteUrl}/web-app-manifest-512x512.png`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: seo.title,
      description: seo.description,
      numberOfItems: tools.length,
      itemListElement: tools.map((tool, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: tool.name,
        description: tool.shortDesc,
        url: new URL(getToolUrl(tool.id, locale), siteUrl).href,
      })),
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
