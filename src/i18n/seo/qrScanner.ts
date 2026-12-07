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

export interface QrScannerSeoData {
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

export const QR_SCANNER_SEO: Record<SupportedLocale, QrScannerSeoData> = {
  en: {
    title: 'QR Code Scanner Online Free — Scan from Image, Paste or Camera | Imglingo',
    description:
      'Free online QR code scanner & reader. Scan QR codes from image files, Ctrl+V screenshots, or webcam—with smart Wi-Fi & vCard parsing. No app, no ads, 100% private.',
    h1: 'QR Code Scanner Online Free',
    subtitle:
      'Scan QR codes from image uploads, Ctrl+V clipboard screenshots, or your live camera. Instant QR-to-text, safe URL preview, Wi-Fi, and vCard parsing—no app required.',
    badgeText: '100% Free • Image + Ctrl+V Paste + Camera • Smart Wi-Fi & vCard • No App Needed',
    whySectionTitle: 'Why Choose Imglingo Over Basic Camera-Only QR Scanners?',
    whySectionSubtitle:
      'Most online QR code readers only turn on your webcam and output plain text. Imglingo gives you 3-in-1 scanning from any image, clipboard, or camera with smart action cards.',
    comparisonHeaders: {
      feature: 'Feature',
      imglingo: 'Imglingo (3-in-1 Scanner)',
      competitors: 'Basic Camera-Only Sites',
    },
    comparisonRows: [
      {
        feature: 'Scan from Image / Screenshot',
        imglingo: 'Upload PNG, JPG, WEBP, SVG or paste with Ctrl+V',
        competitors: 'Camera-only or clunky file upload',
      },
      {
        feature: 'Smart Action Parsing',
        imglingo: 'Auto-detects URLs, Wi-Fi credentials, vCards & raw text',
        competitors: 'Dumps raw unformatted string',
      },
      {
        feature: 'Desktop / PC Without Webcam',
        imglingo: 'Works seamlessly via drag-and-drop & clipboard paste',
        competitors: 'Unusable if no camera is attached',
      },
      {
        feature: 'Privacy & Speed',
        imglingo: '100% client-side decoding—images never leave your device',
        competitors: 'Often uploads images to remote servers',
      },
      {
        feature: 'Ads, Popups & App Install',
        imglingo: 'Zero ads, works directly in Chrome, Safari & mobile',
        competitors: 'Banner ads or forced app downloads',
      },
    ],
    howToTitle: 'How to Scan a QR Code Online in 3 Easy Ways',
    howToSteps: [
      {
        title: '1. Upload an Image, Paste (Ctrl+V), or Use Camera',
        desc: 'Drop any PNG, JPG, WEBP, or SVG QR image, press Ctrl+V to scan a screenshot from your clipboard, or switch to Live Camera.',
      },
      {
        title: '2. Automatic Smart Detection',
        desc: 'Imglingo decodes the QR code locally in milliseconds and identifies whether it is a website link, Wi-Fi network, vCard contact, or plain text.',
      },
      {
        title: '3. Open Safely, Connect, or Copy QR to Text',
        desc: 'Preview URLs before visiting, copy Wi-Fi passwords, save vCard contacts, or copy the decoded text in one click.',
      },
    ],
    crossLinkNote: 'Need to create a permanent, non-expiring QR code instead?',
    crossLinkLabel: 'Free Static QR Code Generator →',
    faqTitle: 'QR Code Scanner — Frequently Asked Questions',
    faqSubtitle: 'Answers to common questions about scanning QR codes online from images, Chrome, PC, and mobile.',
    faqs: [
      {
        question: 'How do I scan a QR code for free?',
        answer:
          'Open Imglingo’s free QR code scanner, then either upload an image, press Ctrl+V to paste a screenshot, or allow camera access. It decodes the QR code immediately with zero fees or sign-up.',
      },
      {
        question: 'What’s the best free QR code scanner for PC and mobile?',
        answer:
          'The best scanner works both with and without a camera. Imglingo combines 3-in-1 scanning (file upload, Ctrl+V clipboard paste, and live camera) with smart Wi-Fi, vCard, and safe link parsing.',
      },
      {
        question: 'Can I scan a QR code online without an app?',
        answer:
          'Yes. Imglingo runs 100% inside your web browser on Windows, Mac, iPhone, and Android—no app download or browser extension required.',
      },
      {
        question: 'Can I scan any QR code?',
        answer:
          'Yes. Imglingo reads standard URLs, plain text (QR to text), Wi-Fi login QR codes, vCard business cards, email, SMS, and location QR codes from PNG, JPG, WEBP, SVG, or live camera.',
      },
      {
        question: 'Can I scan a QR code in Chrome?',
        answer:
          'Yes. In Google Chrome (desktop or mobile), you can take a screenshot and press Ctrl+V directly on this page, drag and drop the QR image, or use your webcam/phone camera right in the tab.',
      },
      {
        question: 'What is the easiest way to scan a QR code on a computer?',
        answer:
          'Take a quick screenshot of the QR code on your screen (Win+Shift+S on Windows or Cmd+Shift+4 on Mac) and press Ctrl+V on this page—Imglingo decodes it instantly.',
      },
      {
        question: 'What is the best free QR scanner for privacy?',
        answer:
          'A client-side scanner like Imglingo is safest because all decoding happens locally in your browser. Your QR images and camera feed are never uploaded to external servers.',
      },
    ],
  },
  pt: {
    title: 'Leitor de QR Code Online Grátis — Ler por Imagem, Ctrl+V ou Câmera | Imglingo',
    description:
      'Leitor de QR Code grátis para ler e escanear QR Code no PC ou celular por imagem, print (Ctrl+V) ou câmera. Conexão Wi-Fi, vCard e links seguros sem baixar app.',
    h1: 'Leitor de QR Code Online Grátis',
    subtitle:
      'Escaneie QR Code no PC ou celular enviando uma imagem, colando um print com Ctrl+V ou usando a câmera ao vivo. Leitura instantânea de links, Wi-Fi e contatos vCard sem baixar aplicativo.',
    badgeText: '100% Grátis • Imagem + Ctrl+V + Câmera • Wi-Fi e vCard • Sem App',
    whySectionTitle: 'Por que usar o Imglingo em vez de leitores básicos apenas de câmera?',
    whySectionSubtitle:
      'A maioria dos sites só abre a webcam e mostra texto bruto. O Imglingo funciona no PC mesmo sem câmera e reconhece Wi-Fi, contatos e links com segurança.',
    comparisonHeaders: {
      feature: 'Recurso',
      imglingo: 'Imglingo (Leitor 3 em 1)',
      competitors: 'Sites Básicos de Câmera',
    },
    comparisonRows: [
      {
        feature: 'Ler QR Code de Imagem / Print',
        imglingo: 'Envie PNG, JPG, WEBP, SVG ou cole com Ctrl+V',
        competitors: 'Apenas câmera ou upload limitado',
      },
      {
        feature: 'Leitura Inteligente',
        imglingo: 'Identifica links, senhas Wi-Fi, vCard e texto puro',
        competitors: 'Mostra apenas texto bruto sem ação',
      },
      {
        feature: 'Ler QR Code no PC sem Câmera',
        imglingo: 'Funciona por arquivo ou Ctrl+V direto na tela',
        competitors: 'Não funciona sem webcam',
      },
      {
        feature: 'Privacidade e Velocidade',
        imglingo: 'Decodificação 100% local no navegador',
        competitors: 'Envia sua imagem para servidores',
      },
      {
        feature: 'Anúncios e Instalação',
        imglingo: 'Zero anúncios, sem precisar baixar leitor de QR code',
        competitors: 'Anúncios e pedidos para instalar app',
      },
    ],
    howToTitle: 'Como Ler QR Code Online em 3 Formas Fáceis',
    howToSteps: [
      {
        title: '1. Envie a Imagem, Cole (Ctrl+V) ou Use a Câmera',
        desc: 'Carregue um arquivo PNG, JPG, WEBP ou SVG, cole uma captura de tela com Ctrl+V ou ative a câmera do dispositivo.',
      },
      {
        title: '2. Reconhecimento Automático',
        desc: 'O leitor decodifica o código QR no navegador e identifica links, redes Wi-Fi, cartões de contato vCard ou texto.',
      },
      {
        title: '3. Acesse com Segurança ou Copie o Texto',
        desc: 'Visualize a URL antes de abrir, copie a senha do Wi-Fi, salve o contato ou copie o conteúdo em um clique.',
      },
    ],
    crossLinkNote: 'Precisa criar um QR Code estático que nunca expira?',
    crossLinkLabel: 'Gerador de QR Code Grátis →',
    faqTitle: 'Leitor de QR Code — Perguntas Frequentes (FAQ)',
    faqSubtitle: 'Tire dúvidas sobre como escanear QR Code no PC, pelo Chrome, por imagem e sem baixar aplicativo.',
    faqs: [
      {
        question: 'Como escanear um QR Code gratuitamente?',
        answer:
          'Basta abrir o leitor de QR Code do Imglingo, enviar a imagem do código, colar um print com Ctrl+V ou ativar a câmera. A leitura é instantânea e 100% gratuita.',
      },
      {
        question: 'Qual é o melhor leitor de QR Code grátis para PC e celular?',
        answer:
          'O melhor leitor é o que não depende apenas da câmera. O Imglingo oferece leitura 3 em 1 (arquivo, Ctrl+V e câmera) além de reconhecer Wi-Fi, vCard e links.',
      },
      {
        question: 'Posso ler QR Code online sem baixar aplicativo?',
        answer:
          'Sim. Você não precisa baixar leitor de QR code no celular nem no PC—tudo funciona direto no navegador sem instalação.',
      },
      {
        question: 'Consigo escanear qualquer tipo de QR Code?',
        answer:
          'Sim. O leitor reconhece links de sites, texto simples, redes Wi-Fi, contatos vCard, e-mail e SMS a partir de imagens PNG, JPG, WEBP, SVG ou pela câmera.',
      },
      {
        question: 'Como ler QR Code no Chrome pelo computador?',
        answer:
          'No Google Chrome, tire um print do QR Code na tela (ou salve a imagem) e pressione Ctrl+V diretamente nesta página para ler na hora.',
      },
      {
        question: 'Qual a forma mais fácil de ler QR Code no PC?',
        answer:
          'Use o atalho de captura de tela (Win+Shift+S no Windows ou Cmd+Shift+4 no Mac) e pressione Ctrl+V aqui no Imglingo. Não precisa nem salvar arquivo nem ter webcam.',
      },
      {
        question: 'Qual é o leitor de QR Code grátis mais seguro?',
        answer:
          'Um leitor 100% local como o Imglingo, pois suas imagens e a câmera são processadas apenas no seu navegador, sem envio para servidores externos.',
      },
    ],
  },
  es: {
    title: 'Escanear Código QR Online Gratis — Lector QR por Imagen o Cámara | Imglingo',
    description:
      'Lector de códigos QR gratis. Escanea un código QR desde imagen, captura con Ctrl+V o cámara web—con lectura inteligente de Wi-Fi y vCard. Sin apps ni anuncios.',
    h1: 'Escáner y Lector de Códigos QR Online Gratis',
    subtitle:
      'Escanea cualquier código QR subiendo una imagen, pegando una captura con Ctrl+V o con tu cámara en vivo. Lectura instantánea de enlaces, Wi-Fi y contactos vCard sin descargar apps.',
    badgeText: '100% Gratis • Imagen + Ctrl+V + Cámara • Wi-Fi y vCard • Sin App',
    whySectionTitle: '¿Por qué elegir Imglingo frente a lectores básicos de solo cámara?',
    whySectionSubtitle:
      'La mayoría de webs solo activan la webcam y muestran texto plano. Imglingo funciona incluso sin cámara y detecta Wi-Fi, contactos y enlaces seguros.',
    comparisonHeaders: {
      feature: 'Característica',
      imglingo: 'Imglingo (Escáner 3 en 1)',
      competitors: 'Webs Básicas de Cámara',
    },
    comparisonRows: [
      {
        feature: 'Escanear QR desde Imagen / Captura',
        imglingo: 'Sube PNG, JPG, WEBP, SVG o pega con Ctrl+V',
        competitors: 'Solo cámara o subida lenta',
      },
      {
        feature: 'Acciones Inteligentes',
        imglingo: 'Detecta URLs, Wi-Fi, vCard y texto al instante',
        competitors: 'Solo muestra texto sin formato',
      },
      {
        feature: 'Usar en PC sin Cámara Web',
        imglingo: 'Funciona arrastrando imagen o pegando con Ctrl+V',
        competitors: 'Inútil si no tienes webcam',
      },
      {
        feature: 'Privacidad y Rapidez',
        imglingo: 'Decodificación 100% local en tu navegador',
        competitors: 'Sube archivos a servidores externos',
      },
      {
        feature: 'Anuncios e Instalación',
        imglingo: 'Cero anuncios y sin descargar aplicaciones',
        competitors: 'Publicidad invasiva o apps obligatorias',
      },
    ],
    howToTitle: 'Cómo Escanear un Código QR Online en 3 Pasos',
    howToSteps: [
      {
        title: '1. Sube Imagen, Pega (Ctrl+V) o Usa la Cámara',
        desc: 'Arrastra un archivo PNG, JPG, WEBP o SVG, pega una captura de pantalla con Ctrl+V o activa tu cámara.',
      },
      {
        title: '2. Detección Automática Inteligente',
        desc: 'Imglingo lee el código QR al instante en tu navegador e identifica si es un enlace, red Wi-Fi, tarjeta vCard o texto.',
      },
      {
        title: '3. Abre con Seguridad o Copia el Resultado',
        desc: 'Revisa el enlace antes de abrirlo, conecta al Wi-Fi, guarda el contacto o copia el texto con un clic.',
      },
    ],
    crossLinkNote: '¿Necesitas crear un código QR gratuito que nunca caduque?',
    crossLinkLabel: 'Generador de Códigos QR Gratis →',
    faqTitle: 'Lector de Códigos QR — Preguntas Frecuentes',
    faqSubtitle: 'Respuestas rápidas sobre cómo escanear un código QR online desde PC, Chrome o móvil sin app.',
    faqs: [
      {
        question: '¿Cómo escanear un código QR gratis?',
        answer:
          'Abre el lector QR de Imglingo y sube una imagen, pega una captura con Ctrl+V o activa tu cámara. El código se decodifica al instante gratis y sin registro.',
      },
      {
        question: '¿Cuál es el mejor lector de códigos QR gratis?',
        answer:
          'El que te permite escanear de cualquier forma: por archivo, desde el portapapeles (Ctrl+V) o por cámara, además de interpretar Wi-Fi y vCards automáticamente como hace Imglingo.',
      },
      {
        question: '¿Puedo escanear un código QR online sin descargar ninguna app?',
        answer:
          'Sí. Funciona 100% en tu navegador (Windows, Mac, Android o iPhone) sin instalar aplicaciones ni extensiones.',
      },
      {
        question: '¿Puedo escanear cualquier código QR?',
        answer:
          'Sí. Lee enlaces web, texto plano, credenciales Wi-Fi, contactos vCard, correo y SMS desde imágenes PNG, JPG, WEBP, SVG o cámara en directo.',
      },
      {
        question: '¿Cómo escanear un código QR en Chrome?',
        answer:
          'En Google Chrome puedes hacer una captura de pantalla del QR y pulsar Ctrl+V directamente en esta página, subir la imagen o dar permiso a la cámara.',
      },
      {
        question: '¿Cuál es la forma más fácil de escanear un código QR en el ordenador?',
        answer:
          'Haz una captura de pantalla (Win+Shift+S en Windows o Cmd+Shift+4 en Mac) y pulsa Ctrl+V en Imglingo: lo leerá al momento sin necesidad de webcam.',
      },
      {
        question: '¿Qué lector QR gratuito protege mejor mi privacidad?',
        answer:
          'Imglingo procesa todo localmente en tu dispositivo, por lo que tus imágenes y la señal de tu cámara nunca se envían a ningún servidor.',
      },
    ],
  },
  ko: {
    title: '온라인 QR 코드 스캐너 — 이미지·Ctrl+V·카메라 큐알 스캔 | Imglingo',
    description:
      '무료 온라인 QR 코드 스캐너. 이미지 파일 업로드, Ctrl+V 캡처 붙여넣기, 웹캠 카메라로 큐알코드를 즉시 인식하세요. 와이파이·명함(vCard) 자동 파싱, 앱 설치 없음.',
    h1: '온라인 QR 코드 스캐너 — 무료 큐알코드 스캔',
    subtitle:
      '이미지 업로드, Ctrl+V 클립보드 붙여넣기, 실시간 카메라 3-in-1 방식으로 PC와 모바일 어디서나 QR 코드를 즉시 인식하세요. 와이파이 연결 및 명함 저장까지 앱 없이 지원합니다.',
    badgeText: '100% 무료 • 이미지 + Ctrl+V + 카메라 • Wi-Fi/명함 인식 • 앱 설치 불필요',
    whySectionTitle: '카메라만 지원하는 일반 큐알 스캐너보다 Imglingo가 나은 이유',
    whySectionSubtitle:
      '대부분의 사이트는 웹캠만 켜지고 단순 텍스트만 보여줍니다. Imglingo는 카메라가 없는 PC에서도 스크린샷 붙여넣기로 바로 스캔할 수 있습니다.',
    comparisonHeaders: {
      feature: '기능 비교',
      imglingo: 'Imglingo (3-in-1 스캐너)',
      competitors: '일반 카메라 전용 사이트',
    },
    comparisonRows: [
      {
        feature: '이미지 / 캡처 스캔',
        imglingo: 'PNG, JPG, WEBP, SVG 업로드 및 Ctrl+V 즉시 붙여넣기',
        competitors: '카메라만 지원하거나 번거로운 업로드',
      },
      {
        feature: '스마트 액션 파싱',
        imglingo: 'URL 미리보기, Wi-Fi 비밀번호, vCard 명함 자동 분류',
        competitors: '단순 문자열만 출력',
      },
      {
        feature: '웹캠 없는 PC 환경',
        imglingo: '드래그 앤 드롭 및 Ctrl+V로 즉시 인식',
        competitors: '카메라가 없으면 사용 불가',
      },
      {
        feature: '개인정보 보안',
        imglingo: '100% 브라우저 로컬 처리 (서버 전송 없음)',
        competitors: '이미지를 외부 서버로 전송',
      },
      {
        feature: '광고 및 앱 설치',
        imglingo: '광고 없음, 크롬·사파리에서 앱 없이 바로 실행',
        competitors: '배너 광고 및 앱 설치 유도',
      },
    ],
    howToTitle: '온라인 QR 코드 스캔 3가지 방법',
    howToSteps: [
      {
        title: '1. 이미지 업로드, Ctrl+V 붙여넣기 또는 카메라 실행',
        desc: 'PNG·JPG·WEBP·SVG 파일을 올리거나, 화면 캡처 후 Ctrl+V로 붙여넣거나, 실시간 카메라 모드를 선택하세요.',
      },
      {
        title: '2. 자동 스마트 큐알코드 인식',
        desc: '브라우저에서 즉시 해독하여 웹사이트 링크, Wi-Fi 접속 정보, 전자명함(vCard), 일반 텍스트를 자동으로 구분합니다.',
      },
      {
        title: '3. 안전한 링크 확인 및 원클릭 복사',
        desc: '이동 전 URL을 미리 확인하고, 와이파이 정보나 추출된 텍스트를 클릭 한 번으로 복사하세요.',
      },
    ],
    crossLinkNote: '만료되지 않는 평생 무료 QR 코드를 직접 만들고 싶으신가요?',
    crossLinkLabel: '무료 QR 코드 생성기 바로가기 →',
    faqTitle: 'QR 코드 스캐너 — 자주 묻는 질문 (FAQ)',
    faqSubtitle: 'PC, 크롬, 모바일에서 앱 없이 무료로 큐알코드를 스캔하는 방법을 확인하세요.',
    faqs: [
      {
        question: 'QR 코드를 무료로 어떻게 스캔하나요?',
        answer:
          'Imglingo QR 코드 스캐너에서 이미지 파일을 올리거나, 캡처한 화면을 Ctrl+V로 붙여넣거나, 카메라를 켜면 요금이나 회원가입 없이 즉시 인식됩니다.',
      },
      {
        question: '가장 좋은 무료 QR 코드 스캐너는 무엇인가요?',
        answer:
          '파일 업로드, Ctrl+V 클립보드 스캔, 실시간 카메라를 모두 지원하고 Wi-Fi·vCard까지 자동 해석해 주는 Imglingo 같은 3-in-1 웹 스캐너가 가장 편리합니다.',
      },
      {
        question: '앱을 설치하지 않고 온라인으로 QR 코드를 스캔할 수 있나요?',
        answer:
          '네. PC, 아이폰, 안드로이드 모두 별도 앱이나 확장 프로그램 설치 없이 웹 브라우저에서 바로 스캔할 수 있습니다.',
      },
      {
        question: '모든 종류의 QR 코드를 인식할 수 있나요?',
        answer:
          '네. 웹사이트 URL, 일반 텍스트, Wi-Fi 접속 정보, vCard 명함, 이메일, SMS 등 표준 QR 코드를 이미지 및 카메라로 모두 인식합니다.',
      },
      {
        question: '크롬(Chrome) 브라우저에서도 QR 코드를 스캔할 수 있나요?',
        answer:
          '네. 크롬에서 화면의 QR 코드를 캡처한 뒤 이 페이지에서 Ctrl+V를 누르거나, 이미지 업로드 또는 웹캠 스캔을 바로 이용할 수 있습니다.',
      },
      {
        question: 'PC에서 QR 코드를 가장 쉽게 스캔하는 방법은 무엇인가요?',
        answer:
          '화면 캡처(Windows: Win+Shift+S / Mac: Cmd+Shift+4) 후 이 페이지에서 Ctrl+V를 누르는 것입니다. 웹캠이 없어도 1초 만에 인식됩니다.',
      },
      {
        question: '개인정보가 안전한 무료 큐알 스캐너는 무엇인가요?',
        answer:
          '모든 해독 과정이 사용자의 브라우저 내부에서만 실행되는 Imglingo를 사용하면 이미지와 카메라 화면이 외부 서버로 전송되지 않아 안전합니다.',
      },
    ],
  },
};

export function getQrScannerJsonLd(locale: SupportedLocale, canonicalUrl: string) {
  const seo = QR_SCANNER_SEO[locale];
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
        '3-in-1 scanning: image upload, Ctrl+V clipboard paste, and live camera',
        'Smart action parsing for URLs, Wi-Fi, and vCard contacts',
        '100% client-side decoding with zero server uploads',
        'No app required, no ads, no sign-up',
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
