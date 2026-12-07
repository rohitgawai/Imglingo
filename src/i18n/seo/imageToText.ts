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

export interface ImageToTextSeoData {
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
  relatedToolsNote: string;
  translateLinkLabel: string;
  handwritingLinkLabel: string;
  faqTitle: string;
  faqSubtitle: string;
  faqs: FaqItem[];
}

export const IMAGE_TO_TEXT_SEO: Record<SupportedLocale, ImageToTextSeoData> = {
  en: {
    title: 'Image to Text Converter Online Free — Fast OCR | Imglingo',
    description:
      'Free image to text converter & extractor. Copy plain or formatted text, tables & DOCX from JPG/PNG—up to 50MB, no ads, no captcha, no sign-up.',
    h1: 'Image to Text Converter Online Free',
    subtitle:
      'Fast, private image to text extractor. Extract plain text, formatted layouts, Markdown tables, and DOCX from JPG, PNG, or screenshots—no sign-up, no ads, no paywalls.',
    badgeText: '100% Free • No Ads or Captcha • Up to 50MB • Formatted Text Included',
    whySectionTitle: 'Why Choose Imglingo Over Freemium Image to Text Tools?',
    whySectionSubtitle:
      'Most online OCR converters lock formatted text behind premium plans, cap file sizes at 20MB, and slow you down with ads, CAPTCHAs, and sign-up walls.',
    comparisonHeaders: {
      feature: 'Feature',
      imglingo: 'Imglingo (100% Free)',
      competitors: 'Typical Freemium OCR',
    },
    comparisonRows: [
      {
        feature: 'Formatted Text, Tables & DOCX',
        imglingo: '100% Free (Plain, Markdown, HTML, DOCX)',
        competitors: 'Locked behind Premium subscription',
      },
      {
        feature: 'Maximum Image Size',
        imglingo: 'Up to 50MB per image',
        competitors: 'Capped at 5MB–20MB',
      },
      {
        feature: 'Ads, Popups & CAPTCHA',
        imglingo: 'Zero ads, zero CAPTCHA',
        competitors: 'Frequent ads & anti-bot CAPTCHAs',
      },
      {
        feature: 'Sign-up & Account',
        imglingo: 'No sign-up required',
        competitors: 'Account required for full features',
      },
      {
        feature: 'Speed & Privacy',
        imglingo: 'Instant local browser processing (no server queue)',
        competitors: 'Uploaded to third-party servers',
      },
    ],
    howToTitle: 'How to Extract Text from an Image in 3 Steps',
    howToSteps: [
      {
        title: '1. Upload, Paste (Ctrl+V), or Snap a Photo',
        desc: 'Drop any PNG, JPG, WEBP, BMP, GIF, or TIFF file up to 50MB, paste a screenshot directly with Ctrl+V, or use your device camera.',
      },
      {
        title: '2. Choose Simple or Formatted Text & Pre-Processing',
        desc: 'Select Simple OCR for clean plain text or Formatted Text for tables and document structure. For blurry or dark images, switch OpenCV modes (High Contrast or Negative Invert).',
      },
      {
        title: '3. Copy or Export to TXT, Markdown, or DOCX',
        desc: 'Copy the extracted text in one click or download it as TXT, Markdown, or a formatted Word (.docx) document.',
      },
    ],
    relatedToolsNote: 'Need to translate text inside an image or transcribe cursive notes?',
    translateLinkLabel: 'Translate Image to Text →',
    handwritingLinkLabel: 'Handwriting to Text →',
    faqTitle: 'Image to Text Converter — Frequently Asked Questions',
    faqSubtitle: 'Everything you need to know about extracting text from images, JPGs, PDFs, and low-quality scans for free.',
    faqs: [
      {
        question: 'Looking for a reliable tool for extracting text from images (especially poor quality images)?',
        answer:
          'Imglingo uses OpenCV image pre-processing before running Tesseract v5 OCR. If your image is blurry, shadowed, or low contrast, switch to High Contrast (Binarize) mode—or Negative Invert for white-on-dark screenshots—to dramatically improve accuracy.',
      },
      {
        question: 'How to extract text from an image?',
        answer:
          'Simply drag and drop your image onto the upload box, press Ctrl+V to paste a screenshot from your clipboard, or click Take Photo. Imglingo automatically detects the language across 100+ scripts and extracts the text in seconds.',
      },
      {
        question: 'Can I use this free online OCR to convert pics and PDF to text?',
        answer:
          'Yes, Imglingo is 100% free for converting pictures (PNG, JPG, WEBP, BMP, GIF, TIFF up to 50MB) to text. For PDF pages, take a screenshot and press Ctrl+V right on this page, or export the PDF page as an image to extract both plain text and tables.',
      },
      {
        question: 'How does the Image to Text converter work?',
        answer:
          'Your image is processed locally inside your browser using WebAssembly-powered OpenCV (for denoising, deskewing, and contrast enhancement) and Tesseract v5 OCR (for character and layout recognition). Nothing is uploaded to a remote server.',
      },
      {
        question: 'How can I extract text from an image for free without paywalls?',
        answer:
          'Unlike freemium OCR sites that charge for formatted text, tables, or DOCX downloads, Imglingo gives you plain text, Formatted View, Markdown tables, HTML tables, and DOCX exports completely free with no sign-up, no ads, and no CAPTCHA.',
      },
      {
        question: 'How can I convert JPG to Text?',
        answer:
          'Click Upload Files or drag any .jpg/.jpeg photo into the dropzone. Within seconds you can copy the plain text or download it as TXT, Markdown, or DOCX.',
      },
      {
        question: 'How do I convert scanned handwriting to text?',
        answer:
          'Select the Handwriting / Notes pre-processing mode in the workspace toolbar, or use our dedicated Handwriting to Text tool for specialized pen-and-paper contrast tuning.',
      },
      {
        question: 'How to copy text from PDF images?',
        answer:
          'When a PDF is a scanned image and you cannot select text, capture the section with your screenshot tool (Win+Shift+S or Cmd+Shift+4) and press Ctrl+V directly on Imglingo to copy the text immediately.',
      },
      {
        question: 'How to scan text from an image on mobile or desktop?',
        answer:
          'Click Take Photo to open your device camera on mobile or desktop, or upload an existing photo. Auto-Detect recognizes over 100 languages automatically.',
      },
      {
        question: 'What are the best ways for text extraction from images?',
        answer:
          'For best accuracy: use clear, well-lit photos; crop out unnecessary backgrounds; use High Contrast (Binarize) for faded receipts or scans; use Negative Invert for dark-mode UI screenshots; and pick Formatted Text when preserving tables.',
      },
    ],
  },
  pt: {
    title: 'Converter Imagem em Texto Online Grátis — Copiar Texto | Imglingo',
    description:
      'Transformar imagem em texto e copiar texto de imagem grátis. Extraia texto simples ou formatado, tabelas e DOCX até 50MB—sem anúncios, captcha ou cadastro.',
    h1: 'Converter Imagem em Texto Online Grátis',
    subtitle:
      'Transforme imagem em texto e copie texto de fotos, prints e documentos com rapidez. Texto simples, tabelas formatadas e DOCX 100% grátis—sem cadastro, anúncios ou limites pagos.',
    badgeText: '100% Grátis • Sem Anúncios ou Captcha • Até 50MB • Texto Formatado Liberado',
    whySectionTitle: 'Por que usar o Imglingo em vez de conversores pagos?',
    whySectionSubtitle:
      'A maioria dos sites freemium cobra para extrair texto formatado, limita imagens a 20MB e atrasa você com anúncios, CAPTCHAs e cadastro obrigatório.',
    comparisonHeaders: {
      feature: 'Recurso',
      imglingo: 'Imglingo (100% Grátis)',
      competitors: 'Conversores Freemium',
    },
    comparisonRows: [
      {
        feature: 'Texto Formatado, Tabelas e DOCX',
        imglingo: '100% Grátis (Simples, Markdown, HTML, DOCX)',
        competitors: 'Bloqueado no plano Premium',
      },
      {
        feature: 'Tamanho Máximo da Imagem',
        imglingo: 'Até 50MB por imagem',
        competitors: 'Limitado a 5MB–20MB',
      },
      {
        feature: 'Anúncios e CAPTCHA',
        imglingo: 'Zero anúncios e zero CAPTCHA',
        competitors: 'Cheio de anúncios e verificações',
      },
      {
        feature: 'Cadastro / Login',
        imglingo: 'Não precisa de conta',
        competitors: 'Exige login para recursos completos',
      },
      {
        feature: 'Velocidade e Privacidade',
        imglingo: 'Processamento instantâneo no seu navegador',
        competitors: 'Arquivos enviados para servidores externos',
      },
    ],
    howToTitle: 'Como Transformar Imagem em Texto em 3 Passos',
    howToSteps: [
      {
        title: '1. Envie, Cole (Ctrl+V) ou Tire Foto',
        desc: 'Arraste arquivos PNG, JPG, WEBP, BMP, GIF ou TIFF até 50MB, cole um print com Ctrl+V ou use a câmera.',
      },
      {
        title: '2. Escolha Texto Simples ou Formatado',
        desc: 'Use OCR Simples para copiar texto rápido ou Texto Formatado para manter tabelas. Para fotos escuras ou borradas, ative Alto Contraste ou Inverter Negativo.',
      },
      {
        title: '3. Copie ou Baixe em TXT, Markdown ou DOCX',
        desc: 'Clique em Copiar Texto para usar na hora ou baixe como documento Word (.docx), Markdown ou TXT.',
      },
    ],
    relatedToolsNote: 'Precisa traduzir o texto dentro da imagem ou transcrever letra cursiva?',
    translateLinkLabel: 'Traduzir Imagem para Texto →',
    handwritingLinkLabel: 'Manuscrito para Texto →',
    faqTitle: 'Imagem para Texto — Perguntas Frequentes (FAQ)',
    faqSubtitle: 'Tire dúvidas sobre como copiar texto de imagem, converter JPG em texto e transcrever documentos grátis.',
    faqs: [
      {
        question: 'Procurando uma ferramenta confiável para extrair texto de imagens (especialmente imagens de baixa qualidade)?',
        answer:
          'O Imglingo aplica pré-processamento OpenCV antes do motor Tesseract v5. Em fotos borradas, com sombra ou pouco contraste, ative o modo Alto Contraste (Binarizar) ou Inverter Negativo para melhorar muito a leitura.',
      },
      {
        question: 'Como extrair e copiar texto de uma imagem?',
        answer:
          'Basta soltar a imagem na área de envio, pressionar Ctrl+V para colar um print da área de transferência ou clicar em Tirar Foto. O sistema detecta o idioma automaticamente entre mais de 100 línguas.',
      },
      {
        question: 'Este OCR online grátis converte fotos e PDF em texto?',
        answer:
          'Sim, é 100% grátis para converter imagens (PNG, JPG, WEBP, BMP, GIF, TIFF até 50MB) em texto. Para páginas de PDF, tire um print da página e pressione Ctrl+V aqui mesmo para extrair texto e tabelas.',
      },
      {
        question: 'Como funciona o conversor de imagem para texto?',
        answer:
          'Todo o processo roda localmente no seu navegador via WebAssembly usando OpenCV (limpeza de ruído e contraste) e Tesseract v5 (reconhecimento OCR). Nenhuma imagem é enviada para servidores.',
      },
      {
        question: 'Como posso transcrever imagem em texto de graça sem assinatura?',
        answer:
          'Ao contrário de ferramentas freemium que cobram por texto formatado e exportação DOCX, o Imglingo libera texto simples, visualização formatada, tabelas Markdown/HTML e DOCX totalmente grátis, sem cadastro e sem anúncios.',
      },
      {
        question: 'Como converter JPG para texto?',
        answer:
          'Clique em Carregar Arquivos ou arraste sua foto .jpg/.jpeg para a página. Em segundos você copia o texto ou baixa em TXT, Markdown ou DOCX.',
      },
      {
        question: 'Como converter manuscrito digitalizado para texto?',
        answer:
          'Selecione o modo Manuscritos e Notas na barra de ferramentas após carregar a foto, ou acesse nossa ferramenta dedicada Manuscrito para Texto.',
      },
      {
        question: 'Como copiar texto de imagens em PDF?',
        answer:
          'Se o PDF for uma imagem escaneada que não permite selecionar texto, faça uma captura de tela do trecho e pressione Ctrl+V no Imglingo para copiar o texto instantaneamente.',
      },
      {
        question: 'Como escanear texto de uma imagem pelo celular ou PC?',
        answer:
          'Clique em Tirar Foto para abrir a câmera do celular ou computador, ou envie uma imagem da galeria. A detecção automática reconhece português e mais de 100 idiomas.',
      },
      {
        question: 'Quais são as melhores práticas para extrair texto de imagens?',
        answer:
          'Use fotos bem iluminadas, recorte bordas desnecessárias, ative Alto Contraste para recibos apagados, use Inverter Negativo em prints com tema escuro e escolha Texto Formatado para preservar tabelas.',
      },
    ],
  },
  es: {
    title: 'Convertir Imagen a Texto Online Gratis — Extraer Texto | Imglingo',
    description:
      'Pasa de imagen a texto y extrae texto de una imagen gratis. Copia texto normal o con formato, tablas y DOCX hasta 50MB. Sin anuncios, sin captcha ni registro.',
    h1: 'Convertir Imagen a Texto Online Gratis',
    subtitle:
      'Pasa de imagen a texto y saca texto de una imagen o captura al instante. Texto plano, tablas con formato y DOCX 100% gratis—sin registro, anuncios ni límites de pago.',
    badgeText: '100% Gratis • Sin Anuncios ni Captcha • Hasta 50MB • Formato Incluido',
    whySectionTitle: '¿Por qué elegir Imglingo frente a herramientas freemium?',
    whySectionSubtitle:
      'La mayoría de convertidores de imagen a texto cobran por el texto con formato, limitan el peso a 20MB y te frenan con anuncios, CAPTCHAs y registro obligatorio.',
    comparisonHeaders: {
      feature: 'Característica',
      imglingo: 'Imglingo (100% Gratis)',
      competitors: 'OCR Freemium Típico',
    },
    comparisonRows: [
      {
        feature: 'Texto con Formato, Tablas y DOCX',
        imglingo: '100% Gratis (Plano, Markdown, HTML, DOCX)',
        competitors: 'Bloqueado en plan Premium',
      },
      {
        feature: 'Tamaño Máximo de Imagen',
        imglingo: 'Hasta 50MB por imagen',
        competitors: 'Limitado a 5MB–20MB',
      },
      {
        feature: 'Anuncios y CAPTCHA',
        imglingo: 'Cero anuncios, cero CAPTCHA',
        competitors: 'Anuncios frecuentes y CAPTCHAs',
      },
      {
        feature: 'Registro / Cuenta',
        imglingo: 'Sin registro ni suscripción',
        competitors: 'Requiere cuenta para funciones clave',
      },
      {
        feature: 'Velocidad y Privacidad',
        imglingo: 'Procesamiento local inmediato en tu navegador',
        competitors: 'Subida a servidores de terceros',
      },
    ],
    howToTitle: 'Cómo Pasar de Imagen a Texto en 3 Pasos',
    howToSteps: [
      {
        title: '1. Sube, Pega (Ctrl+V) o Toma una Foto',
        desc: 'Arrastra archivos PNG, JPG, WEBP, BMP, GIF o TIFF de hasta 50MB, pega una captura con Ctrl+V o usa tu cámara.',
      },
      {
        title: '2. Elige Texto Simple o con Formato',
        desc: 'Usa OCR Simple para texto rápido o Texto con Formato para tablas. Para fotos borrosas u oscuras, activa Alto Contraste o Invertir Negativo.',
      },
      {
        title: '3. Copia o Descarga en TXT, Markdown o DOCX',
        desc: 'Copia el texto extraído con un clic o descárgalo en TXT, Markdown o documento Word (.docx).',
      },
    ],
    relatedToolsNote: '¿Necesitas traducir el texto de la imagen o pasar apuntes a mano a texto?',
    translateLinkLabel: 'Traducir Imagen a Texto →',
    handwritingLinkLabel: 'Manuscrito a Texto →',
    faqTitle: 'Convertidor de Imagen a Texto — Preguntas Frecuentes',
    faqSubtitle: 'Todo sobre cómo extraer y sacar texto de una imagen, JPG o PDF gratis y sin límites.',
    faqs: [
      {
        question: '¿Buscas una herramienta confiable para extraer texto de imágenes (especialmente de baja calidad)?',
        answer:
          'Imglingo utiliza preprocesamiento con OpenCV antes de ejecutar Tesseract v5. Si tu imagen está borrosa o tiene poco contraste, cambia al modo Alto Contraste (Binarizar) o Invertir Negativo para mejorar notablemente la precisión.',
      },
      {
        question: '¿Cómo extraer texto de una imagen?',
        answer:
          'Arrastra tu imagen al recuadro, presiona Ctrl+V para pegar una captura desde el portapapeles o pulsa Tomar Foto. Imglingo detecta automáticamente más de 100 idiomas y saca el texto en segundos.',
      },
      {
        question: '¿Puedo usar este OCR online gratis para pasar fotos y PDF a texto?',
        answer:
          'Sí, es 100% gratis para convertir imágenes (PNG, JPG, WEBP, BMP, GIF, TIFF hasta 50MB) a texto. Para páginas de PDF, haz una captura de pantalla y pégala con Ctrl+V directamente aquí.',
      },
      {
        question: '¿Cómo funciona el convertidor de imagen a texto?',
        answer:
          'Tu imagen se procesa localmente en tu navegador mediante WebAssembly con OpenCV (limpieza de ruido y contraste) y Tesseract v5 OCR. Ningún archivo se envía a servidores externos.',
      },
      {
        question: '¿Cómo sacar texto de una imagen gratis y sin pagar suscripción?',
        answer:
          'A diferencia de las webs freemium que cobran por tablas o descargas DOCX, Imglingo ofrece texto plano, Vista Formateada, tablas Markdown/HTML y DOCX totalmente gratis, sin registro y sin anuncios.',
      },
      {
        question: '¿Cómo convertir JPG a texto?',
        answer:
          'Pulsa Subir Archivos o arrastra cualquier foto .jpg/.jpeg al área de carga. En segundos podrás copiar el texto o exportarlo a TXT, Markdown o DOCX.',
      },
      {
        question: '¿Cómo convertir texto manuscrito escaneado a texto digital?',
        answer:
          'Selecciona el modo Manuscritos / Apuntes en la barra superior tras subir tu imagen, o prueba nuestra herramienta especializada Manuscrito a Texto.',
      },
      {
        question: '¿Cómo copiar texto de imágenes dentro de un PDF?',
        answer:
          'Si el PDF es un documento escaneado que no deja seleccionar texto, toma una captura de esa zona y presiona Ctrl+V en Imglingo para copiar el texto al instante.',
      },
      {
        question: '¿Cómo escanear texto de una imagen desde el móvil o PC?',
        answer:
          'Haz clic en Tomar Foto para usar la cámara de tu dispositivo o sube una foto guardada. La autodetección reconoce español y más de 100 idiomas.',
      },
      {
        question: '¿Cuáles son las mejores formas de extraer texto de imágenes?',
        answer:
          'Usa fotos bien iluminadas, recorta fondos innecesarios, activa Alto Contraste para recibos o escaneos claros, Invertir Negativo para capturas en modo oscuro y Texto con Formato si necesitas conservar tablas.',
      },
    ],
  },
  ko: {
    title: '이미지 텍스트 추출 (OCR) — 사진 글자·표 무료 변환 | Imglingo',
    description:
      '무료 이미지·사진 텍스트 추출기. 일반 텍스트부터 서식 있는 표, 마크다운, DOCX까지 최대 50MB 무료 변환. 광고·캡차·회원가입 없이 브라우저에서 즉시 추출하세요.',
    h1: '이미지 텍스트 추출기 — 사진 글자 무료 변환',
    subtitle:
      '사진 텍스트 추출과 이미지를 텍스트로 변환하는 가장 빠르고 안전한 방법. 일반 글자부터 표, DOCX 서식까지 최대 50MB 무료 지원—광고, 캡차, 회원가입 없음.',
    badgeText: '100% 무료 • 광고/캡차 없음 • 최대 50MB • 표·서식 무료 지원',
    whySectionTitle: '유료·프리미엄 OCR 대신 Imglingo를 선택해야 하는 이유',
    whySectionSubtitle:
      '기존 무료 OCR 사이트들은 서식 있는 텍스트 추출을 유료로 막고, 용량을 20MB로 제한하며, 광고와 캡차(CAPTCHA), 회원가입을 요구합니다.',
    comparisonHeaders: {
      feature: '기능 비교',
      imglingo: 'Imglingo (100% 무료)',
      competitors: '기존 프리미엄 OCR 사이트',
    },
    comparisonRows: [
      {
        feature: '서식 텍스트·표·DOCX 추출',
        imglingo: '100% 무료 (일반, 마크다운, HTML, DOCX)',
        competitors: '유료 플랜(Premium) 결제 필요',
      },
      {
        feature: '최대 이미지 용량',
        imglingo: '이미지당 최대 50MB 지원',
        competitors: '5MB~20MB 용량 제한',
      },
      {
        feature: '광고 및 캡차(CAPTCHA)',
        imglingo: '광고 없음, 캡차 없음',
        competitors: '잦은 광고 및 로봇 방지 캡차',
      },
      {
        feature: '회원가입 / 로그인',
        imglingo: '가입 없이 즉시 사용',
        competitors: '대량·고급 기능 시 로그인 요구',
      },
      {
        feature: '속도 및 개인정보 보안',
        imglingo: '브라우저 내 즉시 처리 (서버 전송 없음)',
        competitors: '외부 서버 업로드 및 대기열 발생',
      },
    ],
    howToTitle: '이미지에서 텍스트 추출하는 3단계 방법',
    howToSteps: [
      {
        title: '1. 파일 업로드, Ctrl+V 붙여넣기 또는 카메라 촬영',
        desc: 'PNG, JPG, WEBP, BMP, GIF, TIFF 이미지를 최대 50MB까지 끌어다 놓거나, 화면 캡처 후 Ctrl+V로 바로 붙여넣으세요.',
      },
      {
        title: '2. 일반 OCR 또는 서식 텍스트 모드 선택',
        desc: '단순 복사는 일반 OCR을, 표와 문단 구조 유지는 서식 텍스트를 선택하세요. 흐리거나 어두운 사진은 고대비 이진화·색상 반전 모드를 켜면 정확도가 올라갑니다.',
      },
      {
        title: '3. 원클릭 복사 또는 TXT·마크다운·DOCX 저장',
        desc: '추출된 텍스트를 클릭 한 번으로 복사하거나 TXT, 마크다운, 워드(.docx) 파일로 다운로드하세요.',
      },
    ],
    relatedToolsNote: '이미지 속 글자를 바로 번역하거나 손글씨 노트를 변환하고 싶으신가요?',
    translateLinkLabel: '이미지 번역기 바로가기 →',
    handwritingLinkLabel: '손글씨 텍스트 변환기 →',
    faqTitle: '이미지 텍스트 추출 (OCR) — 자주 묻는 질문',
    faqSubtitle: '사진 텍스트 추출, PDF 텍스트 추출, 저화질 이미지 인식에 대한 궁금증을 해결해 드립니다.',
    faqs: [
      {
        question: '화질이 안 좋은 이미지에서도 글자를 정확하게 추출할 수 있나요?',
        answer:
          '네. Imglingo는 Tesseract v5 OCR 실행 전 OpenCV 이미지 전처리를 적용합니다. 흐리거나 대비가 낮은 사진은 상단 도구 모음에서 고대비 이진화 모드를, 다크 모드 캡처는 색상 반전 모드를 선택하면 인식률이 크게 향상됩니다.',
      },
      {
        question: '이미지에서 텍스트를 어떻게 추출하나요?',
        answer:
          '업로드 영역에 이미지를 끌어다 놓거나, 클립보드 이미지를 Ctrl+V로 붙여넣거나, 카메라 촬영 버튼을 누르세요. 한국어·영어·일본어 등 100개 이상의 언어를 자동 감지하여 즉시 글자를 추출합니다.',
      },
      {
        question: '무료 온라인 OCR로 사진과 PDF 텍스트 추출이 모두 가능한가요?',
        answer:
          '네, PNG, JPG, WEBP, BMP, GIF, TIFF 이미지(최대 50MB)는 100% 무료로 변환됩니다. PDF 문서의 경우 해당 페이지를 캡처한 뒤 이 페이지에서 Ctrl+V를 누르면 일반 텍스트와 표를 바로 추출할 수 있습니다.',
      },
      {
        question: '이미지 텍스트 변환기는 어떤 원리로 작동하나요?',
        answer:
          'WebAssembly 기반 OpenCV(노이즈 제거 및 대비 최적화)와 Tesseract v5 OCR 엔진이 사용자의 브라우저 내부에서 직접 실행됩니다. 이미지가 외부 서버로 전송되지 않아 보안이 완벽합니다.',
      },
      {
        question: '결제나 회원가입 없이 정말 무료로 텍스트를 추출할 수 있나요?',
        answer:
          '네. 표나 서식 있는 텍스트, DOCX 다운로드를 유료로 제한하는 타 사이트와 달리 Imglingo는 일반 텍스트, 서식 보기, 마크다운 표, HTML 표, DOCX 내보내기를 모두 무료로 제공합니다.',
      },
      {
        question: 'JPG 파일을 텍스트로 어떻게 변환하나요?',
        answer:
          '파일 선택 버튼을 누르거나 .jpg/.jpeg 사진을 화면에 드롭하세요. 몇 초 안에 텍스트를 복사하거나 TXT, 마크다운, DOCX로 저장할 수 있습니다.',
      },
      {
        question: '스캔한 손글씨 노트를 텍스트로 변환하려면 어떻게 하나요?',
        answer:
          '이미지를 불러온 뒤 전처리 모드에서 손글씨 / 필기 노트를 선택하거나, 필기 인식에 특화된 손글씨 텍스트 변환 도구를 이용해 보세요.',
      },
      {
        question: 'PDF 이미지 속 글자를 복사하려면 어떻게 해야 하나요?',
        answer:
          '드래그가 안 되는 스캔본 PDF라면 원하는 영역을 화면 캡처한 후 Imglingo 화면에서 Ctrl+V를 누르면 즉시 글자를 복사할 수 있습니다.',
      },
      {
        question: '모바일이나 PC에서 이미지 글자를 스캔하는 방법은 무엇인가요?',
        answer:
          '카메라 촬영 버튼을 눌러 기기 카메라로 문서를 바로 찍거나 갤러리 사진을 업로드하세요. 자동 언어 감지가 한국어와 다국어를 즉시 인식합니다.',
      },
      {
        question: '이미지 텍스트 추출 정확도를 높이는 가장 좋은 방법은 무엇인가요?',
        answer:
          '조명이 밝고 글자가 수평인 사진을 사용하고, 불필요한 배경을 잘라낸 뒤 업로드하세요. 흐린 영수증은 고대비 이진화, 어두운 화면 캡처는 색상 반전, 표가 포함된 문서는 서식 텍스트 모드를 권장합니다.',
      },
    ],
  },
};

export function getImageToTextJsonLd(locale: SupportedLocale, canonicalUrl: string) {
  const seo = IMAGE_TO_TEXT_SEO[locale];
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
        'Plain text & formatted text extraction',
        'Markdown, HTML table & DOCX export',
        '100+ languages auto-detect',
        'Up to 50MB client-side OCR',
        'No ads, no CAPTCHA, no sign-up',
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
