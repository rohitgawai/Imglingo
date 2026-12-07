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

export interface HandwritingToTextSeoData {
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

export const HANDWRITING_TO_TEXT_SEO: Record<SupportedLocale, HandwritingToTextSeoData> = {
  en: {
    title: 'Handwriting to Text Converter Online Free — Scan Notes to Word | Imglingo',
    description:
      'Free handwriting to text converter online. Scan handwritten notes, cursive journals & receipts into digital text or Word (DOCX) with shadow removal—no sign-up, no paid credits.',
    h1: 'Handwriting to Text Converter Online Free',
    subtitle:
      'Convert handwriting to text from notebooks, cursive notes, whiteboards, and receipts. Adaptive shadow removal, local dictionary correction, and free Word (DOCX) & TXT export—no sign-up required.',
    badgeText: '100% Free • No Sign-Up Required • Adaptive Shadow Removal • Free DOCX & TXT',
    whySectionTitle: 'Why Choose Imglingo Over Paid Handwriting Transcription Platforms?',
    whySectionSubtitle:
      'Academic and enterprise transcription platforms require account sign-up and charge per-page credits. Imglingo lets you scan handwriting to text immediately for free.',
    comparisonHeaders: {
      feature: 'Feature',
      imglingo: 'Imglingo (100% Free)',
      competitors: 'Paid Transcription Platforms',
    },
    comparisonRows: [
      {
        feature: 'Pricing & Page Credits',
        imglingo: '100% free & unlimited—zero credit packs',
        competitors: 'Paid plans or limited free trial credits',
      },
      {
        feature: 'Account & Sign-Up',
        imglingo: 'No sign-up required—start scanning immediately',
        competitors: 'Mandatory account registration & login',
      },
      {
        feature: 'Notebook Shadow & Contrast Tuning',
        imglingo: 'Adaptive shadow removal for pen, pencil & lined paper',
        competitors: 'Often requires manual pre-cleaning',
      },
      {
        feature: 'Word (DOCX) & TXT Export',
        imglingo: 'Free unrestricted Copy, TXT & Word (.doc/.docx)',
        competitors: 'Advanced exports gated behind subscriptions',
      },
      {
        feature: 'Privacy',
        imglingo: 'Runs 100% locally in your browser',
        competitors: 'Uploaded and stored on external servers',
      },
    ],
    howToTitle: 'How to Convert Handwriting to Text in 3 Steps',
    howToSteps: [
      {
        title: '1. Upload or Snap a Photo of Your Handwritten Notes',
        desc: 'Drop a photo of notebook pages, cursive notes, or receipts, paste with Ctrl+V, or capture directly with your camera.',
      },
      {
        title: '2. Automatic Shadow Removal & Line Segmentation',
        desc: 'Imglingo cleans uneven lighting and lined-paper shadows, then extracts handwritten text with local dictionary spell-correction.',
      },
      {
        title: '3. Copy Notes or Download Free TXT / Word',
        desc: 'Copy your digitized notes in one click or export directly to TXT or Word without sign-up or paywalls.',
      },
    ],
    crossLinkNote: 'Working with printed documents, screenshots, or structured tables instead?',
    crossLinkLabel: 'Use Image to Text (OCR) Converter →',
    faqTitle: 'Handwriting to Text Converter — Frequently Asked Questions',
    faqSubtitle: 'Common questions about scanning handwritten notes, cursive writing, and exporting to Word for free.',
    faqs: [
      {
        question: 'How do I convert handwriting to text online for free?',
        answer:
          'Upload a photo of your handwritten page to Imglingo, let the adaptive shadow removal and OCR engine process it locally in your browser, and copy or download the text for free with no sign-up.',
      },
      {
        question: 'Can I scan handwritten notes directly into Word?',
        answer:
          'Yes. After Imglingo converts your handwriting to digital text, click Download DOCX to save it as a Word-compatible document or Copy Notes to paste straight into Microsoft Word or Google Docs.',
      },
      {
        question: 'Does this handwritten to text converter work on cursive or messy notes?',
        answer:
          'Imglingo includes specialized adaptive thresholding to separate ink from lined paper shadows plus local dictionary auto-correction to clean up common recognition typos.',
      },
      {
        question: 'Do I need to create an account or buy credits like Transkribus?',
        answer:
          'No. Unlike credit-based platforms that require registration, Imglingo is 100% free, unlimited, and requires no account.',
      },
      {
        question: 'Are my handwritten journals and private notes kept private?',
        answer:
          'Yes. All image pre-processing and OCR run locally inside your browser—your personal notes and journals are never uploaded to external servers.',
      },
    ],
  },
  pt: {
    title: 'Converter Escrita à Mão em Texto Online Grátis — Transcrição | Imglingo',
    description:
      'Transcrição de escrita manual para texto digital grátis. Converta anotações de caderno, letra cursiva e recibos em texto ou Word sem cadastro e sem créditos pagos.',
    h1: 'Converter Escrita à Mão em Texto Online Grátis',
    subtitle:
      'Faça a transcrição de escrita manual de cadernos, anotações de aula e recibos com remoção adaptativa de sombras, correção por dicionário e download grátis em TXT ou Word—sem cadastro.',
    badgeText: '100% Grátis • Sem Cadastro • Remoção de Sombras • Exportar TXT e Word',
    whySectionTitle: 'Por que escolher o Imglingo em vez de plataformas pagas de transcrição?',
    whySectionSubtitle:
      'Plataformas tradicionais exigem criação de conta e cobram créditos por página. O Imglingo converte sua escrita à mão em texto na hora e de graça.',
    comparisonHeaders: {
      feature: 'Recurso',
      imglingo: 'Imglingo (100% Grátis)',
      competitors: 'Plataformas Pagas',
    },
    comparisonRows: [
      {
        feature: 'Preço e Créditos',
        imglingo: '100% grátis e ilimitado—sem compra de créditos',
        competitors: 'Planos pagos após poucos créditos de teste',
      },
      {
        feature: 'Cadastro Obrigatório',
        imglingo: 'Sem login—use imediatamente',
        competitors: 'Exige registro e login para transcrever',
      },
      {
        feature: 'Remoção de Sombras de Caderno',
        imglingo: 'Filtros adaptativos para caneta, lápis e folha pautada',
        competitors: 'Depende de imagens perfeitamente escaneadas',
      },
      {
        feature: 'Download em Word e TXT',
        imglingo: 'Copiar, TXT e Word liberados gratuitamente',
        competitors: 'Exportações avançadas bloqueadas no plano pago',
      },
      {
        feature: 'Privacidade',
        imglingo: 'Processamento 100% local no navegador',
        competitors: 'Arquivos enviados para servidores externos',
      },
    ],
    howToTitle: 'Como Transcrever Escrita Manual em 3 Passos',
    howToSteps: [
      {
        title: '1. Envie a Foto das suas Anotações',
        desc: 'Carregue uma foto do caderno, cole com Ctrl+V ou tire foto pela câmera.',
      },
      {
        title: '2. Limpeza de Sombra e Reconhecimento',
        desc: 'O sistema remove sombras da folha e linhas de caderno, extraindo o texto manuscrito com correção ortográfica local.',
      },
      {
        title: '3. Copie ou Baixe em TXT e Word',
        desc: 'Copie o texto transcrito em 1 clique ou baixe em arquivo TXT ou Word gratuitamente.',
      },
    ],
    crossLinkNote: 'Precisa extrair texto de livros impressos, prints ou tabelas?',
    crossLinkLabel: 'Usar Imagem para Texto (OCR) →',
    faqTitle: 'Manuscrito para Texto — Perguntas Frequentes (FAQ)',
    faqSubtitle: 'Dúvidas sobre como converter escrita à mão em texto digital grátis e sem cadastro.',
    faqs: [
      {
        question: 'Como converter escrita à mão em texto gratuitamente?',
        answer:
          'Envie a foto da sua folha escrita à mão no Imglingo. A ferramenta remove sombras automaticamente, reconhece as palavras no navegador e libera a cópia ou download grátis sem cadastro.',
      },
      {
        question: 'Funciona com anotações de caderno e letra cursiva?',
        answer:
          'Sim. O filtro adaptativo foi ajustado para separar a tinta da caneta das linhas e sombras do papel, além de contar com correção local por dicionário.',
      },
      {
        question: 'Preciso criar conta ou pagar créditos como em outros sites?',
        answer:
          'Não. O Imglingo não exige login e não cobra por página transcrita.',
      },
      {
        question: 'Posso salvar o texto manuscrito em formato Word?',
        answer:
          'Sim. Após a transcrição, clique em Download DOCX para baixar um arquivo compatível com Microsoft Word e Google Docs.',
      },
      {
        question: 'Minhas anotações pessoais ficam seguras?',
        answer:
          'Sim. Tudo roda localmente no seu navegador—nenhuma foto de diário ou caderno é enviada para servidores externos.',
      },
    ],
  },
  es: {
    title: 'Convertir Escritura a Mano en Texto Online Gratis — Pasar a Word | Imglingo',
    description:
      'Pasa texto escrito a mano a Word y texto digital gratis. Convierte apuntes, letra manuscrita y notas sin registro ni créditos de pago como en alternativas de pago.',
    h1: 'Convertir Escritura a Mano en Texto Gratis',
    subtitle:
      'Pasa texto escrito a mano a digital y Word desde cuadernos, apuntes y recibos. Eliminación adaptativa de sombras, autocorrección local y descarga gratuita—sin registro ni límites.',
    badgeText: '100% Gratis • Sin Registro • Sin Créditos • Exporta a Word y TXT',
    whySectionTitle: '¿Por qué elegir Imglingo frente a plataformas de transcripción de pago?',
    whySectionSubtitle:
      'Alternativas como Transkribus exigen registro obligatorio y cobran créditos tras unas pocas páginas. Imglingo transcribe tus apuntes al instante y sin costo.',
    comparisonHeaders: {
      feature: 'Característica',
      imglingo: 'Imglingo (100% Gratis)',
      competitors: 'Plataformas de Pago (ej. Transkribus)',
    },
    comparisonRows: [
      {
        feature: 'Precio y Créditos',
        imglingo: '100% gratis e ilimitado—sin comprar créditos',
        competitors: 'Planes de pago o prueba limitada por páginas',
      },
      {
        feature: 'Registro de Cuenta',
        imglingo: 'Sin registro—empieza a transcribir al instante',
        competitors: 'Requiere crear cuenta y verificar correo',
      },
      {
        feature: 'Sombras y Hojas Rayadas',
        imglingo: 'Eliminación adaptativa de sombras de cuaderno',
        competitors: 'Pensado para archivos escaneados de archivo histórico',
      },
      {
        feature: 'Pasar Texto Escrito a Mano a Word',
        imglingo: 'Descarga directa a Word (DOCX) y TXT gratis',
        competitors: 'Opciones de exportación ligadas a suscripción',
      },
      {
        feature: 'Privacidad',
        imglingo: 'Procesamiento 100% local en tu navegador',
        competitors: 'Subida y almacenamiento en servidores externos',
      },
    ],
    howToTitle: 'Cómo Pasar Texto Escrito a Mano a Word en 3 Pasos',
    howToSteps: [
      {
        title: '1. Sube la Foto de tus Apuntes Escritos a Mano',
        desc: 'Arrastra la imagen de tu libreta, pégala con Ctrl+V o tómala directamente con la cámara.',
      },
      {
        title: '2. Limpieza de Sombras y Reconocimiento',
        desc: 'Imglingo elimina sombras y líneas del papel y convierte la escritura a mano en texto con autocorrección local.',
      },
      {
        title: '3. Copia o Descarga Gratis en Word (DOCX) o TXT',
        desc: 'Copia tus notas digitales o descárgalas directamente en formato Word o TXT sin registro.',
      },
    ],
    crossLinkNote: '¿Tienes documentos impresos, capturas de pantalla o tablas?',
    crossLinkLabel: 'Usar Convertidor de Imagen a Texto (OCR) →',
    faqTitle: 'Manuscrito a Texto — Preguntas Frecuentes',
    faqSubtitle: 'Respuestas rápidas sobre cómo convertir escritura a mano en texto y pasarlo a Word gratis.',
    faqs: [
      {
        question: '¿Cómo convertir escritura a mano en texto gratis?',
        answer:
          'Sube una foto de tus apuntes a Imglingo. La herramienta elimina sombras en tu navegador, extrae el texto y te permite copiarlo o descargarlo gratis sin registro.',
      },
      {
        question: '¿Cómo pasar texto escrito a mano a Word?',
        answer:
          'Una vez transcrito el texto, pulsa Download DOCX para descargar un archivo compatible con Microsoft Word y Google Docs, o cópialo en un clic.',
      },
      {
        question: '¿Es una buena alternativa gratuita a Transkribus para apuntes rápidos?',
        answer:
          'Sí. Para apuntes de clase, diarios, listas y recibos, Imglingo no exige crear cuenta ni gastar créditos de transcripción.',
      },
      {
        question: '¿Funciona con letra cursiva o cuadernos con poca luz?',
        answer:
          'Sí. Incorpora umbralización adaptativa para separar la tinta de sombras o renglones y autocorrección ortográfica local.',
      },
      {
        question: '¿Mis apuntes y diarios personales están seguros?',
        answer:
          'Totalmente. Todo el reconocimiento ocurre localmente en tu navegador sin subir imágenes a servidores externos.',
      },
    ],
  },
  ko: {
    title: '손글씨 텍스트 변환기 무료 — 필기체 인식 & 워드 저장 | Imglingo',
    description:
      '무료 손글씨 텍스트 변환 사이트. 공책 필기, 손글씨 메모, 영수증을 그림자 제거와 철자 보정으로 텍스트·워드(DOCX)로 변환하세요. 회원가입·유료 크레딧 없음.',
    h1: '손글씨 텍스트 변환기 (무료 필기체 인식)',
    subtitle:
      '노트 필기, 손글씨 메모, 칠판, 영수증 사진을 디지털 텍스트로 변환하세요. 가우시안 그림자 제거, 로컬 사전 철자 교정, 무료 TXT·워드 저장을 가입 없이 제공합니다.',
    badgeText: '100% 무료 • 회원가입 없음 • 필기 그림자 제거 • DOCX/TXT 무료 저장',
    whySectionTitle: '유료 필기체 인식 플랫폼보다 Imglingo가 더 편한 이유',
    whySectionSubtitle:
      '기존 필기체 변환 사이트는 회원가입을 강제하거나 페이지당 유료 크레딧을 요구합니다. Imglingo는 별도 가입 없이 브라우저에서 즉시 변환합니다.',
    comparisonHeaders: {
      feature: '기능 비교',
      imglingo: 'Imglingo (100% 무료)',
      competitors: '유료 필기체 변환 사이트',
    },
    comparisonRows: [
      {
        feature: '요금 및 크레딧 제한',
        imglingo: '100% 무료·무제한—결제 크레딧 없음',
        competitors: '무료 체험 후 유료 크레딧 결제 필요',
      },
      {
        feature: '회원가입 / 로그인',
        imglingo: '가입 없이 즉시 손글씨 변환',
        competitors: '필수 회원가입 및 로그인 요구',
      },
      {
        feature: '노트 그림자 · 줄무늬 보정',
        imglingo: '적응형 그림자 제거로 펜/연필 필기 선명화',
        competitors: '깨끗한 스캔본 위주로 최적화',
      },
      {
        feature: '워드(DOCX) · TXT 내보내기',
        imglingo: '복사, TXT, 워드 파일 무료 다운로드',
        competitors: '고급 내보내기 유료 제한',
      },
      {
        feature: '개인정보 보안',
        imglingo: '브라우저 내 100% 로컬 처리',
        competitors: '외부 서버로 필기 이미지 전송',
      },
    ],
    howToTitle: '3단계로 손글씨를 텍스트로 변환하는 방법',
    howToSteps: [
      {
        title: '1. 손글씨 노트 또는 메모 사진 업로드',
        desc: '공책 필기나 영수증 사진을 올리거나 Ctrl+V 붙여넣기, 카메라 촬영으로 바로 불러오세요.',
      },
      {
        title: '2. 적응형 그림자 제거 및 필기체 인식',
        desc: '종이 그늘과 노트 줄을 정리한 뒤 손글씨를 텍스트로 추출하고 로컬 사전으로 오타를 보정합니다.',
      },
      {
        title: '3. 원클릭 복사 또는 TXT·워드 저장',
        desc: '변환된 필기 내용을 한 번에 복사하거나 TXT, 워드 문서로 무료 저장하세요.',
      },
    ],
    crossLinkNote: '손글씨가 아닌 인쇄물, 화면 캡처, 표 문서에서 글자를 추출하고 싶으신가요?',
    crossLinkLabel: '이미지 텍스트 추출기 (OCR) 바로가기 →',
    faqTitle: '손글씨 텍스트 변환 — 자주 묻는 질문 (FAQ)',
    faqSubtitle: '필기체 인식, 노트 그림자 제거, 무료 워드 저장에 대한 궁금증을 확인하세요.',
    faqs: [
      {
        question: '손글씨를 무료로 텍스트로 변환하려면 어떻게 하나요?',
        answer:
          'Imglingo 손글씨 변환 페이지에 필기 사진을 올리면 그림자 제거 후 브라우저에서 즉시 텍스트로 추출되며, 가입 없이 무료로 복사·저장할 수 있습니다.',
      },
      {
        question: '공책 줄이나 그늘이 있는 필기 사진도 인식되나요?',
        answer:
          '네. 가우시안 적응형 그림자 제거 필터가 노트 배경과 잉크 글씨를 분리해 인쇄물보다 어두운 필기 사진도 깔끔하게 처리합니다.',
      },
      {
        question: '변환한 손글씨를 워드(DOCX)나 TXT로 저장할 수 있나요?',
        answer:
          '네. 추출 완료 후 TXT 다운로드 또는 DOCX 다운로드 버튼을 누르면 별도 제한 없이 바로 파일로 저장됩니다.',
      },
      {
        question: '회원가입이나 유료 크레딧 결제가 필요한가요?',
        answer:
          '아니요. Imglingo는 회원가입이나 페이지당 크레딧 차감 없이 누구나 무제한 무료로 이용할 수 있습니다.',
      },
      {
        question: '개인 일기나 필기 노트가 외부 서버에 저장되나요?',
        answer:
          '저장되지 않습니다. 모든 이미지 보정과 문자 인식이 사용자 브라우저 내부에서만 실행됩니다.',
      },
    ],
  },
};

export function getHandwritingToTextJsonLd(locale: SupportedLocale, canonicalUrl: string) {
  const seo = HANDWRITING_TO_TEXT_SEO[locale];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: seo.h1,
      description: seo.description,
      url: canonicalUrl,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web',
      inLanguage: locale,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Adaptive shadow removal for handwritten notes and lined paper',
        'Local dictionary auto-correction',
        'Free Copy, TXT, and Word (DOCX) export',
        '100% client-side in-browser processing with no sign-up',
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
