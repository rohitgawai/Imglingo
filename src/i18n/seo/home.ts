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

export interface HomeEditorialBlock {
  heading: string;
  paragraphs: string[];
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
  editorialTitle: string;
  editorialBlocks: HomeEditorialBlock[];
}

export const HOME_SEO: Record<SupportedLocale, HomeSeoData> = {
  en: {
    title: 'Imglingo — Image to Text, Image Translator, PDF & QR Tools',
    description:
      'Free online Image to Text (OCR), Image Translator, Image to PDF, and static QR code generator in your browser—100% private with zero uploads.',
    hero: {
      badge: '100% Client-Side • Zero Uploads • Free Forever',
      h1: 'Free Image to Text, Image Translator & Document Tools',
      subtitle:
        'Extract text with OCR, translate images cleanly, convert images to PDF, and create lifetime QR codes directly in your browser—no sign-up, no watermarks.',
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
    editorialTitle: 'Complete Guide to Imglingo’s Free Online Image & Document Tools',
    editorialBlocks: [
      {
        heading: 'Why Browser-Based, Client-Side Document Tools Are Replacing Cloud Converters',
        paragraphs: [
          'Most online file converters force a frustrating trade-off: to extract text from a screenshot, merge photos into a PDF, or generate a QR code, you have to upload sensitive documents to an unknown remote server, wait in processing queues, or create an account just to export a clean file. Imglingo eliminates that friction entirely by delivering free online image and document tools that run 100% locally inside your web browser.',
          'Powered by deterministic WebAssembly (WASM) and HTML5 Canvas engines—including Tesseract v5, OpenCV pre-processing, pdf-lib, jsQR, and qrcode—every calculation happens directly on your device’s CPU. Your invoices, IDs, handwritten study notes, receipts, and private Wi-Fi credentials never leave your computer or phone. Because there are no file-processing servers or GPU queues in the middle, results appear instantaneously with zero bandwidth waste and zero risk of server-side data leaks.',
        ],
      },
      {
        heading: '8 Specialized Tools for OCR, Translation, PDFs, and Static QR Codes',
        paragraphs: [
          'Whether you are a student digitizing lecture notes, a developer extracting tabular data, a designer creating vector QR assets, or an office professional assembling print-ready PDFs, Imglingo provides eight focused utilities under one roof. Our Image to Text (OCR) converter recognizes over 100 languages and goes beyond plain text by parsing structured tables directly into Markdown, HTML, CSV, and Microsoft Word (DOCX) formats without paywalls. For cursive notes and whiteboard snapshots, our Handwriting to Text tool applies contrast normalization and adaptive thresholding before running OCR.',
          'Our Image Translator detects text regions inside photographs, signs, or scanned pages and uses Telea background inpainting to cleanly remove the original text—avoiding the ugly solid white boxes common in basic translators—while giving you an interactive layer to edit translated text. For document workflows, Image to PDF combines multiple PNG, JPG, or WebP images into crisp, multi-page PDF documents with custom page sizes, orientations, and margins. Meanwhile, Invert Image & Binarize lets you flip photographic negatives or apply Otsu thresholding to prepare low-contrast scans for higher OCR accuracy.',
          'For everyday sharing and marketing, Imglingo includes a lifetime Static QR Code Generator and an instant QR Code Scanner. Unlike subscription QR platforms that route scans through tracking links that expire when you stop paying, Imglingo encodes URLs, plain text, Wi-Fi network credentials, vCard contact cards, emails, and SMS payloads directly into static PNG and scalable vector SVG codes that work forever. Finally, our Text to Image Quote generator helps writers and creators turn text into crisp, high-resolution typography cards with curated color palettes and social aspect ratios.',
        ],
      },
      {
        heading: 'Built for Speed, Offline Reliability, and Pro Formats—Free Forever',
        paragraphs: [
          'By relying on deterministic open-source computer-vision algorithms rather than expensive generative AI APIs, Imglingo avoids hallucinations, unpredictable rate limits, and hidden subscription walls. Once your browser loads the lightweight WebAssembly modules, you can drag and drop files, paste screenshots with Ctrl+V, or use your device camera—even on slow connections or offline. Every export format, from CSV spreadsheets and DOCX documents to 300-DPI PNGs and vector SVGs, remains completely free with no watermarks and no sign-up required.',
        ],
      },
    ],
  },
  es: {
    title: 'Imglingo — Imagen a Texto, Traductor de Imágenes, PDF y QR',
    description:
      'Herramientas gratis en tu navegador: Imagen a Texto (OCR), Traductor de Imágenes, Imagen a PDF y códigos QR estáticos sin subir archivos.',
    hero: {
      badge: '100% Local • Sin Subidas • Gratis para Siempre',
      h1: 'Imagen a Texto, Traductor de Imágenes y Herramientas PDF Gratis',
      subtitle:
        'Extrae texto con OCR, traduce imágenes sin parches blancos, convierte a PDF y genera códigos QR permanentes en tu navegador sin registros.',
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
    editorialTitle: 'Guía Completa de las Herramientas Online Gratis de Imglingo',
    editorialBlocks: [
      {
        heading: 'Por Qué las Herramientas Locales en el Navegador Superan a los Convertidores en la Nube',
        paragraphs: [
          'La mayoría de los convertidores en línea te obligan a subir archivos privados a servidores remotos, esperar en colas de procesamiento o pagar suscripciones solo para exportar una tabla o un código QR sin marca de agua. Imglingo elimina esa fricción ofreciendo herramientas online gratis de imagen y documentos que se ejecutan al 100% localmente dentro de tu navegador.',
          'Impulsado por motores deterministas en WebAssembly (WASM) y HTML5 Canvas —incluyendo Tesseract v5, preprocesamiento OpenCV, pdf-lib, jsQR y qrcode—, todo el procesamiento ocurre directamente en la memoria de tu dispositivo. Tus facturas, apuntes manuscritos, recibos o contraseñas Wi-Fi nunca salen de tu computadora o teléfono, garantizando privacidad absoluta y resultados instantáneos.',
        ],
      },
      {
        heading: '8 Utilidades Especializadas para OCR, Traducción, PDF y Códigos QR Estáticos',
        paragraphs: [
          'Imglingo reúne ocho herramientas diseñadas para estudiantes, desarrolladores, diseñadores y profesionales. Nuestro convertidor de Imagen a Texto (OCR) reconoce más de 100 idiomas y extrae tablas estructuradas directamente a Texto Plano, Markdown, HTML, CSV y DOCX sin muros de pago. Para apuntes escritos a mano y pizarras, Manuscrito a Texto aplica filtros de contraste y binarización adaptativa antes del reconocimiento.',
          'Nuestro Traductor de Imágenes detecta texto en fotos y reconstruye el fondo mediante inpainting Telea para evitar parches blancos, permitiéndote editar la traducción de forma interactiva. Para documentos, Imagen a PDF combina múltiples imágenes en un PDF listo para imprimir con márgenes y tamaños personalizados, mientras que Invertir Imagen y Binarizar optimiza escaneos difíciles mediante umbral de Otsu.',
          'Además, el Generador de Códigos QR crea códigos estáticos permanentes en SVG vectorial y PNG HD para URLs, Wi-Fi, vCard y texto sin redirecciones que caducan, complementado por un Escáner QR por imagen o cámara y un Generador de Citas en Imagen con tipografía nítida.',
        ],
      },
      {
        heading: 'Velocidad, Uso Offline y Formatos Profesionales Gratis para Siempre',
        paragraphs: [
          'Al utilizar algoritmos deterministas de código abierto en lugar de costosas APIs de IA generativa, Imglingo evita alucinaciones, límites diarios y suscripciones ocultas. Arrastra archivos o pega capturas con Ctrl+V y exporta en formatos profesionales sin marcas de agua ni registros.',
        ],
      },
    ],
  },
  pt: {
    title: 'Imglingo — Imagem para Texto, Tradutor de Imagens, PDF e QR',
    description:
      'Ferramentas grátis no navegador: Imagem para Texto (OCR), Tradutor de Imagens, Imagem para PDF e QR codes estáticos sem enviar arquivos.',
    hero: {
      badge: '100% Local • Zero Uploads • Grátis para Sempre',
      h1: 'Imagem para Texto, Tradutor de Imagens e Ferramentas PDF Grátis',
      subtitle:
        'Extraia texto com OCR, traduza imagens sem caixas brancas, converta para PDF e gere QR codes permanentes no navegador—sem cadastro.',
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
    editorialTitle: 'Guia Completo das Ferramentas Online Grátis do Imglingo',
    editorialBlocks: [
      {
        heading: 'Por Que Ferramentas Locais no Navegador Substituem Conversores na Nuvem',
        paragraphs: [
          'A maioria dos conversores online exige que você envie arquivos privados para servidores remotos, aguarde em filas ou pague planos mensais para exportar uma tabela ou um QR Code sem marca d’água. O Imglingo elimina esse problema oferecendo ferramentas online grátis de imagem e documentos que rodam 100% localmente no seu navegador.',
          'Com motores determinísticos em WebAssembly (WASM) e HTML5 Canvas — incluindo Tesseract v5, pré-processamento OpenCV, pdf-lib, jsQR e qrcode — todo o processamento acontece na memória do seu dispositivo. Suas faturas, anotações manuscritas, recibos e senhas Wi-Fi nunca saem do seu aparelho.',
        ],
      },
      {
        heading: '8 Ferramentas Especializadas para OCR, Tradução, PDF e QR Codes Estáticos',
        paragraphs: [
          'O Imglingo reúne oito utilitários focados em estudantes, desenvolvedores, designers e profissionais. Nossa ferramenta Imagem para Texto (OCR) reconhece mais de 100 idiomas e exporta tabelas estruturadas diretamente para Texto Simples, Markdown, HTML, CSV e DOCX gratuitamente. Para cadernos e quadros brancos, Manuscrito para Texto aplica normalização de contraste antes do OCR.',
          'O Tradutor de Imagens detecta texto em fotos e restaura o fundo com inpainting Telea sem caixas brancas, permitindo editar a tradução na hora. Já Imagem para PDF une várias imagens em um PDF pronto para impressão com tamanhos e margens personalizadas, enquanto Inverter Imagem e Binarizar prepara digitalizações difíceis com limiarização de Otsu.',
          'Para compartilhamento seguro, o Gerador de QR Code cria códigos estáticos vitalícios em SVG vetorial e PNG HD sem links de redirecionamento que expiram, acompanhado de um Leitor de QR Code via imagem ou câmera e um Gerador de Citações Tipográficas.',
        ],
      },
      {
        heading: 'Rapidez, Uso Offline e Formatos Profissionais Sem Paywalls',
        paragraphs: [
          'Ao usar algoritmos determinísticos de código aberto em vez de APIs caras de IA generativa, o Imglingo evita alucinações, limites diários e assinaturas surpresa. Arraste arquivos ou cole capturas com Ctrl+V e baixe seus resultados sem cadastro e sem marcas d’água.',
        ],
      },
    ],
  },
  ko: {
    title: 'Imglingo — 무료 이미지 글자 추출(OCR), 이미지 번역기, PDF · QR 도구',
    description:
      '서버 업로드 없이 브라우저에서 바로 쓰는 무료 이미지 글자 추출(OCR), 이미지 번역기, 이미지 PDF 변환, 평생 무료 정적 QR 코드 도구.',
    hero: {
      badge: '100% 브라우저 로컬 처리 • 서버 업로드 없음 • 평생 무료',
      h1: '무료 이미지 글자 추출, 이미지 번역기 및 문서 도구',
      subtitle:
        '회원가입이나 워터마크 없이 브라우저에서 바로 OCR 글자 추출, 이미지 번역, PDF 병합, 평생 무료 QR 코드 생성을 이용하세요.',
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
    editorialTitle: 'Imglingo 무료 온라인 이미지 및 문서 도구 완벽 가이드',
    editorialBlocks: [
      {
        heading: '클라우드 변환기 대신 브라우저 기반 로컬 도구를 사용해야 하는 이유',
        paragraphs: [
          '대부분의 온라인 파일 변환기는 스크린샷에서 텍스트를 추출하거나 PDF를 병합하고 QR 코드를 생성할 때 민감한 파일을 원격 서버에 업로드하고, 대기열을 기다리거나, 유료 구독을 요구합니다. Imglingo는 웹 브라우저 내부에서 100% 로컬로 실행되는 무료 온라인 이미지 및 문서 도구를 제공하여 이러한 불편을 없앴습니다.',
          'Tesseract v5, OpenCV 전처리, pdf-lib, jsQR, qrcode 등 검증된 WebAssembly(WASM)와 HTML5 Canvas 엔진을 기반으로 모든 연산이 사용자 기기의 CPU에서 직접 처리됩니다. 청구서, 손글씨 노트, 영수증, Wi-Fi 비밀번호는 기기 밖으로 절대 전송되지 않으며 서버 대기 없이 즉시 결과를 확인할 수 있습니다.',
        ],
      },
      {
        heading: 'OCR, 번역, PDF 변환 및 정적 QR 코드를 위한 8가지 전문 도구',
        paragraphs: [
          'Imglingo는 학생, 개발자, 디자이너, 사무직 사용자를 위해 8가지 핵심 유틸리티를 한곳에 모았습니다. 이미지 글자 추출(OCR) 도구는 100개 이상의 언어를 인식하며 일반 텍스트뿐만 아니라 표 데이터를 Markdown, HTML, CSV, DOCX 형식으로 무료 내보내기할 수 있습니다. 손글씨 텍스트 변환 도구는 대비 정규화와 적응형 이진화 필터를 적용해 필기 노트와 화이트보드 사진의 인식률을 높여줍니다.',
          '이미지 번역기는 사진 속 텍스트 영역을 감지한 뒤 Telea 인페인팅 알고리즘으로 배경을 자연스럽게 복원하여 어색한 흰색 상자 없이 번역 텍스트를 편집할 수 있게 해줍니다. 또한 이미지 PDF 변환 도구로 여러 이미지를 인쇄용 PDF로 손쉽게 합칠 수 있으며, 이미지 색상 반전 및 이진화 도구로 네거티브 필름 반전이나 Otsu 임계값 처리를 수행할 수 있습니다.',
          '평생 무료 정적 QR 코드 생성기는 만료되거나 추적 리디렉션을 거치지 않는 영구 SVG·PNG QR 코드를 생성하며, QR 코드 스캐너와 타이포그래피 인용구 이미지 생성기까지 모두 무료로 이용할 수 있습니다.',
        ],
      },
      {
        heading: '빠른 속도, 오프라인 지원, 워터마크 없는 프로 내보내기',
        paragraphs: [
          '비용이 많이 드는 생성형 AI API 대신 결정론적 오픈소스 컴퓨터 비전 알고리즘을 사용하므로 환각 현상이나 일일 사용량 제한이 없습니다. 파일을 끌어다 놓거나 Ctrl+V로 붙여넣고 회원가입과 워터마크 없이 모든 결과물을 자유롭게 다운로드하세요.',
        ],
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
