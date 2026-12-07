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

export interface ImageTranslatorSeoData {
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
  languagesNoteTitle: string;
  languagesNoteBody: string;
  crossLinkNote: string;
  crossLinkLabel: string;
  faqTitle: string;
  faqSubtitle: string;
  faqs: FaqItem[];
}

export const IMAGE_TRANSLATOR_SEO: Record<SupportedLocale, ImageTranslatorSeoData> = {
  en: {
    title: 'Image Translator Free Online Unlimited — Manga & Photo | Imglingo',
    description:
      'Free unlimited image translator online. Translate Japanese manga, English to Tamil, Malayalam, Gujarati & 25+ languages with clean background inpainting—no sign-up, no captcha.',
    h1: 'Image Translator Online Free & Unlimited',
    subtitle:
      'Translate text inside photos, screenshots, and manga with clean Telea background inpainting and an interactive edit layer. Supports Japanese to English, Tamil, Malayalam, Gujarati, and 25+ languages—no sign-up, no captcha.',
    badgeText: '100% Free Unlimited • No Sign-Up or Captcha • Clean Inpainting • Editable Text',
    whySectionTitle: 'Why Choose Imglingo Over Paid Image Translators?',
    whySectionSubtitle:
      'Most image translation sites lock features behind paid plans, cap file sizes at 10MB, force sign-up, and paste awkward boxes that ruin the original layout.',
    comparisonHeaders: {
      feature: 'Feature',
      imglingo: 'Imglingo (100% Free)',
      competitors: 'Paid / Freemium Translators',
    },
    comparisonRows: [
      {
        feature: 'Pricing & Usage Limits',
        imglingo: '100% free & unlimited—no credit packs or subscriptions',
        competitors: 'Paid plans required or strict daily free limits',
      },
      {
        feature: 'Sign-up & CAPTCHA',
        imglingo: 'Zero sign-up, zero CAPTCHA, instant access',
        competitors: 'Account required; CAPTCHAs on free tier',
      },
      {
        feature: 'Background & Style Preservation',
        imglingo: 'OpenCV Telea inpainting + interactive editable text layer',
        competitors: 'Clunky white boxes; mismatched text you cannot fix',
      },
      {
        feature: 'Manga & Regional Languages',
        imglingo: 'Japanese to English, Tamil, Malayalam, Gujarati & 25+ languages',
        competitors: 'Limited language pairs or extra cost for Asian/Indic scripts',
      },
      {
        feature: 'All Image Formats & Speed',
        imglingo: 'PNG, JPG, WEBP, BMP, GIF—instant in-browser canvas rendering',
        competitors: '10MB caps and slow server queues',
      },
    ],
    howToTitle: 'How to Translate Text in an Image (Full Guide)',
    howToSteps: [
      {
        title: '1. Upload or Paste (Ctrl+V) Any Image',
        desc: 'Drop a photo, manga panel, product label, or screenshot (PNG, JPG, WEBP, BMP, GIF) or paste directly with Ctrl+V.',
      },
      {
        title: '2. Pick Source & Target Language',
        desc: 'Use Auto-Detect or select Japanese, English, Spanish, Tamil, Malayalam, Gujarati, Korean, and more.',
      },
      {
        title: '3. Fine-Tune Text & Download Clean Result',
        desc: 'Imglingo inpaints the original background cleanly and lets you edit, resize, or restyle any translated text block before downloading.',
      },
    ],
    languagesNoteTitle: 'Popular Language Pairs Supported Free',
    languagesNoteBody:
      'Translate Japanese to English for manga and comics, English to Tamil, English to Malayalam photo translation, English to Gujarati photo translation, Spanish, Portuguese, Korean, Hindi, Arabic, Chinese, and 25+ languages.',
    crossLinkNote: 'Only want to copy the original text from the picture without translating?',
    crossLinkLabel: 'Extract Text with Image to Text (OCR) →',
    faqTitle: 'Image Translator — Frequently Asked Questions',
    faqSubtitle: 'Everything you need to know about translating photos, manga, and screenshots online for free.',
    faqs: [
      {
        question: 'Which tool can translate photos without charging or requiring sign-up?',
        answer:
          'Imglingo translates photos, screenshots, and manga panels 100% free in your browser with no sign-up, no CAPTCHA, and no daily credit limits—combining Tesseract OCR, translation, and OpenCV Telea background inpainting.',
      },
      {
        question: 'What does it mean to translate an image?',
        answer:
          'Translating an image means detecting text inside a picture (OCR), translating it into your chosen language, seamlessly erasing the original text from the background, and rendering the new text in place.',
      },
      {
        question: 'How can I extract text from a picture?',
        answer:
          'Imglingo automatically extracts text from your picture before translating it. If you just want to copy the extracted text as plain text, Markdown, or DOCX, use our free Image to Text (OCR) tool.',
      },
      {
        question: 'How to translate text in an image?',
        answer:
          'Upload your image or press Ctrl+V to paste it, select your target language (such as English, Tamil, Malayalam, Gujarati, Spanish, or Korean), and click Translate. You can even click any translated text block on the canvas to edit its wording or size.',
      },
      {
        question: 'How to translate an image from Japanese to English (like manga)?',
        answer:
          'Set the source language to Japanese (or Auto-Detect) and target language to English. Imglingo removes the original Japanese text cleanly and places editable English text inside speech bubbles or captions.',
      },
      {
        question: 'What is the best program or app for translating images?',
        answer:
          'A browser-based tool like Imglingo is ideal because it works on desktop and mobile with zero installation, preserves your photo textures with Telea inpainting, and lets you manually adjust text formatting if needed.',
      },
      {
        question: 'How to translate images: full guide for clean results?',
        answer:
          '1) Use a clear image or screenshot; 2) Choose the exact source script (or Auto-Detect) and target language; 3) Let Telea inpainting clean the background; 4) Use the interactive edit layer to tweak font size, position, or phrasing so meaning and style match perfectly.',
      },
    ],
  },
  pt: {
    title: 'Tradutor de Imagens Online Grátis e Ilimitado — Traduzir Foto | Imglingo',
    description:
      'Tradutor de imagens e fotos online grátis e ilimitado. Traduza texto de imagem e mangás com restauração limpa do fundo sem caixas brancas—sem cadastro e sem captcha.',
    h1: 'Tradutor de Imagens Online Grátis',
    subtitle:
      'Traduza texto de imagens, fotos, cardápios e capturas de tela com restauração natural de fundo (inpainting) e camada editável. Grátis, ilimitado e sem cadastro.',
    badgeText: '100% Grátis Ilimitado • Sem Cadastro ou Captcha • Fundo Restaurado • Texto Editável',
    whySectionTitle: 'Por que escolher o Imglingo em vez de tradutores pagos?',
    whySectionSubtitle:
      'Muitos tradutores de fotos cobram assinatura, limitam o arquivo a 10MB, exigem login e cobrem a imagem com caixas brancas feias que estragam o design.',
    comparisonHeaders: {
      feature: 'Recurso',
      imglingo: 'Imglingo (100% Grátis)',
      competitors: 'Tradutores Pagos / Freemium',
    },
    comparisonRows: [
      {
        feature: 'Preço e Limites',
        imglingo: '100% grátis e ilimitado—sem assinatura',
        competitors: 'Exige plano pago ou limita imagens grátis',
      },
      {
        feature: 'Cadastro e CAPTCHA',
        imglingo: 'Sem login e sem CAPTCHA',
        competitors: 'Obriga criar conta e resolver CAPTCHA',
      },
      {
        feature: 'Preservação do Fundo e Estilo',
        imglingo: 'Inpainting OpenCV Telea + texto editável na imagem',
        competitors: 'Caixas opacas feias e texto impossível de editar',
      },
      {
        feature: 'Idiomas Suportados',
        imglingo: 'Português, Inglês, Espanhol, Japonês, Coreano e +25 idiomas',
        competitors: 'Restringe idiomas asiáticos aos planos pagos',
      },
      {
        feature: 'Formatos e Velocidade',
        imglingo: 'PNG, JPG, WEBP, BMP, GIF—rápido no navegador',
        competitors: 'Limite de 10MB e filas em servidor',
      },
    ],
    howToTitle: 'Como Traduzir Texto de Imagem em 3 Passos',
    howToSteps: [
      {
        title: '1. Envie sua Foto ou Cole com Ctrl+V',
        desc: 'Solte qualquer imagem PNG, JPG, WEBP, BMP ou GIF, ou cole um print direto da área de transferência.',
      },
      {
        title: '2. Escolha o Idioma de Origem e Destino',
        desc: 'Use Detecção Automática ou escolha entre Português, Inglês, Espanhol, Japonês, Coreano e mais de 25 idiomas.',
      },
      {
        title: '3. Ajuste o Texto Editável e Baixe',
        desc: 'O Imglingo apaga o texto antigo preservando o fundo e permite editar palavras, tamanho e posição antes de salvar.',
      },
    ],
    languagesNoteTitle: 'Tradução por Foto em Mais de 25 Idiomas',
    languagesNoteBody:
      'Traduza fotos de Inglês para Português, Japonês para Inglês/Português (mangás), Espanhol, Coreano, Francês, Alemão e muito mais sem limites.',
    crossLinkNote: 'Quer apenas copiar o texto original da foto sem traduzir?',
    crossLinkLabel: 'Extrair Texto com Imagem para Texto (OCR) →',
    faqTitle: 'Tradutor de Imagens — Perguntas Frequentes (FAQ)',
    faqSubtitle: 'Tudo sobre como traduzir fotos, prints e textos em imagens gratuitamente.',
    faqs: [
      {
        question: 'Qual ferramenta traduz fotos gratuitamente sem precisar de conta?',
        answer:
          'O Imglingo traduz textos em fotos e imagens 100% grátis direto no navegador, sem cadastro, sem CAPTCHA e sem limite de uso.',
      },
      {
        question: 'O que significa traduzir uma imagem?',
        answer:
          'Significa reconhecer o texto dentro da foto (OCR), traduzi-lo para o idioma desejado, limpar o texto original preservando a textura do fundo e inserir a tradução no mesmo lugar.',
      },
      {
        question: 'Como posso extrair apenas o texto de uma imagem?',
        answer:
          'O tradutor já faz a leitura automática, mas se você quiser apenas copiar o texto original ou exportar para Word/Markdown, use nossa ferramenta gratuita Imagem para Texto (OCR).',
      },
      {
        question: 'Como traduzir texto de imagem no celular ou PC?',
        answer:
          'Envie a foto (ou cole com Ctrl+V no PC), escolha o idioma de destino e aguarde alguns segundos. Depois você pode clicar em qualquer frase traduzida para ajustar o texto.',
      },
      {
        question: 'Como traduzir mangás ou fotos em japonês e inglês?',
        answer:
          'Selecione Japonês (ou Auto-Detectar) como idioma de origem e Português ou Inglês como destino. O inpainting limpa os balões e mantém o desenho intacto.',
      },
      {
        question: 'Qual o melhor programa ou site para traduzir imagens?',
        answer:
          'Um tradutor online com edição interativa como o Imglingo é a melhor escolha, pois não exige instalação, não coloca caixas brancas grosseiras e permite corrigir qualquer palavra manualmente.',
      },
      {
        question: 'Guia completo: como conseguir a melhor tradução em fotos?',
        answer:
          'Use imagens nítidas, selecione o idioma de destino correto e aproveite a camada editável do Imglingo para ajustar o tamanho da fonte ou refinar a tradução se necessário.',
      },
    ],
  },
  es: {
    title: 'Traductor de Imágenes Online Gratis e Ilimitado — Traducir Foto | Imglingo',
    description:
      'Traductor de imágenes y traductor con foto gratis e ilimitado. Traduce texto en fotos y mangas con reconstrucción limpia del fondo sin parches blancos—sin registro ni captcha.',
    h1: 'Traductor de Imágenes Online Gratis',
    subtitle:
      'Traduce texto dentro de fotos, capturas y cómics con inpainting limpio de fondo y capa editable en el navegador. Gratis, ilimitado, sin registro y sin CAPTCHA.',
    badgeText: '100% Gratis Ilimitado • Sin Registro ni Captcha • Fondo Limpio • Texto Editable',
    whySectionTitle: '¿Por qué elegir Imglingo frente a traductores de imágenes de pago?',
    whySectionSubtitle:
      'Otros traductores por imagen cobran suscripciones, limitan el peso a 10MB, exigen cuenta y tapan tu foto con recuadros blancos opacos.',
    comparisonHeaders: {
      feature: 'Característica',
      imglingo: 'Imglingo (100% Gratis)',
      competitors: 'Traductores de Pago',
    },
    comparisonRows: [
      {
        feature: 'Precio y Límites',
        imglingo: '100% gratis e ilimitado—sin planes de pago',
        competitors: 'Solo de pago o con límites muy estrictos',
      },
      {
        feature: 'Registro y CAPTCHA',
        imglingo: 'Sin cuenta y sin CAPTCHA',
        competitors: 'Requiere registro y verificaciones',
      },
      {
        feature: 'Reconstrucción de Fondo y Estilo',
        imglingo: 'Inpainting OpenCV Telea + capa de texto editable',
        competitors: 'Cajas blancas feas y texto fijo sin edición',
      },
      {
        feature: 'Idiomas y Manga',
        imglingo: 'Español, Inglés, Japonés, Coreano, Portugués y +25 idiomas',
        competitors: 'Idiomas asiáticos limitados en plan gratis',
      },
      {
        feature: 'Formatos y Rapidez',
        imglingo: 'PNG, JPG, WEBP, BMP, GIF—renderizado en el navegador',
        competitors: 'Límite de 10MB y colas de espera',
      },
    ],
    howToTitle: 'Cómo Traducir una Imagen en 3 Pasos',
    howToSteps: [
      {
        title: '1. Sube tu Foto o Pega con Ctrl+V',
        desc: 'Arrastra una imagen PNG, JPG, WEBP, BMP o GIF, o pega una captura directamente desde el portapapeles.',
      },
      {
        title: '2. Elige el Idioma de Origen y Destino',
        desc: 'Usa Detección Automática o selecciona Español, Inglés, Japonés, Coreano, Francés y más de 25 idiomas.',
      },
      {
        title: '3. Edita el Texto si Quieres y Descarga',
        desc: 'Imglingo reconstruye el fondo sin parches blancos y te deja editar, mover o redimensionar el texto traducido antes de descargar.',
      },
    ],
    languagesNoteTitle: 'Traductor por Foto en Más de 25 Idiomas',
    languagesNoteBody:
      'Traduce imágenes de Inglés a Español, Japonés a Español/Inglés (manga), Portugués, Coreano, Francés, Alemán y muchos más gratis.',
    crossLinkNote: '¿Solo quieres sacar el texto original de la imagen sin traducirlo?',
    crossLinkLabel: 'Extraer Texto con Imagen a Texto (OCR) →',
    faqTitle: 'Traductor de Imágenes — Preguntas Frecuentes',
    faqSubtitle: 'Todo sobre cómo traducir fotos, capturas y texto en imágenes online gratis.',
    faqs: [
      {
        question: '¿Qué herramienta puede traducir fotos gratis sin registro?',
        answer:
          'Imglingo traduce texto en fotos e imágenes 100% gratis en tu navegador, sin crear cuenta, sin CAPTCHA y sin límites de uso.',
      },
      {
        question: '¿Qué significa traducir una imagen?',
        answer:
          'Consiste en detectar el texto dentro de la fotografía (OCR), traducirlo al idioma elegido, borrar el texto original respetando el fondo y colocar el nuevo texto en su lugar.',
      },
      {
        question: '¿Cómo puedo extraer solo el texto de una foto?',
        answer:
          'Si solo deseas copiar el texto sin traducirlo o exportarlo a Word/Markdown, utiliza nuestra herramienta gratuita Imagen a Texto (OCR).',
      },
      {
        question: '¿Cómo traducir texto en una imagen paso a paso?',
        answer:
          'Sube la foto o pégala con Ctrl+V, selecciona el idioma de destino y pulsa Traducir. Después puedes hacer clic en el texto sobre el lienzo para ajustar palabras o tamaño.',
      },
      {
        question: '¿Cómo traducir imágenes de manga o japonés a español/inglés?',
        answer:
          'Elige Japonés (o Detección Automática) como origen y Español o Inglés como destino. El inpainting limpia los bocadillos manteniendo el dibujo original.',
      },
      {
        question: '¿Cuál es el mejor programa o web para traducir imágenes?',
        answer:
          'Una herramienta web con capa editable como Imglingo, porque funciona sin descargas, limpia el fondo con Telea inpainting y te permite ajustar el formato final.',
      },
      {
        question: 'Guía completa para traducir imágenes con buen acabado',
        answer:
          'Usa imágenes nítidas, elige el idioma correcto y aprovecha la capa interactiva de Imglingo para ajustar el tamaño de fuente o pulir cualquier frase antes de guardar.',
      },
    ],
  },
  ko: {
    title: '무료 이미지 번역기 — 배경 복원·만화 번역·인브라우저 편집 | Imglingo',
    description:
      '무제한 무료 이미지 번역기. 일본어 만화, 영어, 한국어 등 25개 이상 언어를 어색한 흰색 박스 없이 Telea 배경 인페인팅으로 자연스럽게 번역하세요. 가입·캡차 없음.',
    h1: '무료 이미지 번역기 (배경 복원 인페인팅)',
    subtitle:
      '사진, 스크린샷, 일본어 만화 속 글자를 자연스러운 배경 복원(Telea 인페인팅)으로 깔끔하게 번역하세요. 번역된 텍스트를 캔버스에서 직접 수정할 수 있으며 가입·캡차 없이 무제한 무료입니다.',
    badgeText: '100% 무제한 무료 • 가입/캡차 없음 • 자연스러운 배경 복원 • 텍스트 직접 편집',
    whySectionTitle: '유료 이미지 번역 사이트보다 Imglingo가 더 좋은 이유',
    whySectionSubtitle:
      '대부분의 이미지 번역기는 유료 결제만 지원하거나, 10MB 용량 제한과 회원가입을 요구하며, 원본 위에 투박한 흰색 상자를 덮어 씌웁니다.',
    comparisonHeaders: {
      feature: '기능 비교',
      imglingo: 'Imglingo (100% 무료)',
      competitors: '유료 / 부분 무료 번역기',
    },
    comparisonRows: [
      {
        feature: '가격 및 사용 횟수',
        imglingo: '100% 무료·무제한—유료 결제 없음',
        competitors: '유료 플랜 필수 또는 엄격한 무료 횟수 제한',
      },
      {
        feature: '회원가입 및 캡차',
        imglingo: '가입 불필요, 캡차 없음',
        competitors: '계정 로그인 및 로봇 방지 캡차 요구',
      },
      {
        feature: '배경 복원 및 글자 편집',
        imglingo: 'OpenCV Telea 배경 인페인팅 + 캔버스 직접 수정 지원',
        competitors: '어색한 흰색 박스 덮어쓰기, 문구 수정 불가',
      },
      {
        feature: '만화 · 다국어 지원',
        imglingo: '일본어·영어·한국어·중국어 등 25개 이상 언어',
        competitors: '고화질·특수 언어 유료 제한',
      },
      {
        feature: '이미지 형식 및 속도',
        imglingo: 'PNG, JPG, WEBP, BMP, GIF 모두 지원',
        competitors: '10MB 용량 제한 및 서버 대기 시간',
      },
    ],
    howToTitle: '3단계로 이미지 속 글자 번역하는 방법',
    howToSteps: [
      {
        title: '1. 이미지 업로드 또는 Ctrl+V 붙여넣기',
        desc: '사진, 화면 캡처, 만화 이미지(PNG, JPG, WEBP, BMP, GIF)를 올리거나 Ctrl+V로 즉시 붙여넣으세요.',
      },
      {
        title: '2. 원본 언어 및 번역할 언어 선택',
        desc: '자동 감지를 사용하거나 일본어, 영어, 한국어, 스페인어 등 25개 이상 언어 중 원하는 언어를 고르세요.',
      },
      {
        title: '3. 번역 텍스트 미세 조정 후 저장',
        desc: '원본 배경을 자연스럽게 복원한 뒤 번역문을 배치합니다. 문구나 글자 크기를 캔버스에서 바로 수정하고 다운로드하세요.',
      },
    ],
    languagesNoteTitle: '25개 이상 다국어 이미지 번역 무료 지원',
    languagesNoteBody:
      '일본어→한국어/영어 만화 번역, 영어→한국어 제품 안내서 번역, 스페인어·포르투갈어·중국어 등 다양한 언어 쌍을 무료로 변환합니다.',
    crossLinkNote: '번역 없이 이미지 속 원본 글자만 텍스트로 추출하고 싶으신가요?',
    crossLinkLabel: '무료 이미지 텍스트 추출기 (OCR) 바로가기 →',
    faqTitle: '이미지 번역기 — 자주 묻는 질문 (FAQ)',
    faqSubtitle: '사진 번역, 만화 번역, 텍스트 편집 방법에 대한 자주 묻는 질문입니다.',
    faqs: [
      {
        question: '결제나 회원가입 없이 사진을 무료로 번역할 수 있는 도구가 있나요?',
        answer:
          '네. Imglingo 이미지 번역기는 회원가입, 캡차, 횟수 제한 없이 브라우저에서 100% 무료로 사진과 스크린샷을 번역해 줍니다.',
      },
      {
        question: '이미지 번역은 어떤 과정으로 이루어지나요?',
        answer:
          '이미지 속 글자를 OCR로 인식한 뒤 원하는 언어로 번역하고, OpenCV Telea 인페인팅으로 기존 글자 자리를 배경 색상에 맞게 메운 다음 번역문을 배치합니다.',
      },
      {
        question: '사진에서 글자만 따로 추출하려면 어떻게 하나요?',
        answer:
          '번역 없이 텍스트만 복사하거나 워드(DOCX)·마크다운으로 저장하고 싶다면 무료 이미지 텍스트 추출기(OCR) 도구를 이용해 주세요.',
      },
      {
        question: '이미지 속 텍스트를 어떻게 번역하나요?',
        answer:
          '이미지를 업로드하거나 Ctrl+V로 붙여넣고 목표 언어를 선택한 뒤 번역 버튼을 누르세요. 완료 후 캔버스의 번역 글자를 클릭해 직접 수정할 수도 있습니다.',
      },
      {
        question: '일본어 만화나 외국어 스크린샷도 깔끔하게 번역되나요?',
        answer:
          '네. 일본어(또는 자동 감지)를 원본 언어로 선택하면 말풍선이나 배경을 망가뜨리지 않고 자연스럽게 번역문을 입혀 줍니다.',
      },
      {
        question: '가장 좋은 무료 이미지 번역 사이트/프로그램은 무엇인가요?',
        answer:
          '별도 설치 없이 웹에서 바로 동작하고, 배경 복원 인페인팅과 번역 텍스트 직접 편집 기능을 모두 무료로 제공하는 Imglingo가 가장 실용적입니다.',
      },
      {
        question: '이미지 번역을 가장 깔끔하게 하는 팁이 있나요?',
        answer:
          '해상도가 선명한 이미지를 올리고, 번역이 끝난 뒤 편집 레이어에서 글자 크기나 어색한 직역 문구를 살짝 다듬으면 원본처럼 자연스러운 결과물을 얻을 수 있습니다.',
      },
    ],
  },
};

export function getImageTranslatorJsonLd(locale: SupportedLocale, canonicalUrl: string) {
  const seo = IMAGE_TRANSLATOR_SEO[locale];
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
        '100% free & unlimited image translation',
        'OpenCV Telea background inpainting without white boxes',
        'Interactive in-browser editable text layer',
        'Supports 25+ languages including Japanese, Tamil, Malayalam, Gujarati, Spanish, Portuguese, Korean',
        'No sign-up, no CAPTCHA',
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
