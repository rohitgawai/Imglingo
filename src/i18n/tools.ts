export interface LocalizedTool {
  id: string;
  number: number;
  slug: string;
  name: string;
  shortDesc: string;
  tagline: string;
  category: 'vision' | 'document' | 'utility';
  isClientSideOnly: boolean;
  status: 'active' | 'coming_soon';
}

export type SupportedLocale = 'en' | 'es' | 'pt' | 'ko';

export const TOOLS_CONFIG: Record<string, Record<SupportedLocale, { slug: string; name: string; shortDesc: string; tagline: string }>> = {
  'image-to-text': {
    en: {
      slug: 'image-to-text',
      name: 'Image to Text (OCR)',
      shortDesc: 'Extract clean plain text, structured tables, CSV, and DOCX for free.',
      tagline: 'High-accuracy OCR powered by Tesseract v5 & OpenCV table detection.'
    },
    es: {
      slug: 'imagen-a-texto',
      name: 'Imagen a Texto (OCR)',
      shortDesc: 'Extrae texto limpio, tablas estructuradas, CSV y DOCX sin costos.',
      tagline: 'OCR de alta precisión con Tesseract v5 y detección de tablas OpenCV.'
    },
    pt: {
      slug: 'imagem-para-texto',
      name: 'Imagem para Texto (OCR)',
      shortDesc: 'Extraia texto limpo, tabelas estruturadas, CSV e DOCX 100% grátis.',
      tagline: 'OCR de alta precisão com Tesseract v5 e detecção de tabelas OpenCV.'
    },
    ko: {
      slug: '이미지-글자-추출',
      name: '이미지 글자 추출 (OCR)',
      shortDesc: '표, 마크다운, CSV, DOCX 서식을 무료로 정밀하게 텍스트로 추출합니다.',
      tagline: 'Tesseract v5 및 OpenCV 기반 고정밀 비(非)AI OCR.'
    }
  },
  'image-translator': {
    en: {
      slug: 'image-translator',
      name: 'Image Translator',
      shortDesc: 'Translate text in images with clean background inpainting without white boxes.',
      tagline: 'Offline translation with Telea background inpainting and interactive edit layer.'
    },
    es: {
      slug: 'traductor-de-imagenes',
      name: 'Traductor de Imágenes',
      shortDesc: 'Traduce texto en fotos con reconstrucción limpia de fondo sin parches blancos.',
      tagline: 'Traducción offline con inpainting Telea y capa editable interactiva.'
    },
    pt: {
      slug: 'tradutor-de-imagens',
      name: 'Tradutor de Imagens',
      shortDesc: 'Traduza texto em imagens com restauração de fundo sem caixas brancas feias.',
      tagline: 'Tradução offline com inpainting Telea e edição interativa de texto.'
    },
    ko: {
      slug: '이미지-번역기',
      name: '이미지 번역기',
      shortDesc: '어색한 흰색 상자 없이 배경을 깔끔하게 복원하여 이미지를 번역합니다.',
      tagline: 'OpenCV Telea 인페인팅 및 인브라우저 편집 레이어 지원 오프라인 번역.'
    }
  },
  'qr-code-generator': {
    en: {
      slug: 'qr-code-generator',
      name: 'QR Code Generator',
      shortDesc: '100% static lifetime QR codes. Never expires, zero redirect traps, free vector SVG & PNG.',
      tagline: 'Pure client-side QR generation for URLs, Wi-Fi, vCards, Text, and SMS.'
    },
    es: {
      slug: 'generador-de-codigo-qr',
      name: 'Generador de Códigos QR',
      shortDesc: 'Códigos QR estáticos de por vida. Nunca caducan, sin trampas de redirección, SVG y PNG gratis.',
      tagline: 'Generación 100% en el navegador para URLs, Wi-Fi, vCard y texto.'
    },
    pt: {
      slug: 'gerador-de-qr-code',
      name: 'Gerador de QR Code',
      shortDesc: 'Códigos QR estáticos vitalícios. Nunca expiram, sem redirecionamentos, SVG e PNG grátis.',
      tagline: 'Geração no navegador para URLs, Wi-Fi, contatos vCard e texto.'
    },
    ko: {
      slug: 'qr-코드-생성기',
      name: 'QR 코드 생성기',
      shortDesc: '평생 만료되지 않는 100% 정적 QR 코드. 리다이렉트 낚시 없음, SVG 및 고화질 PNG 무료.',
      tagline: 'URL, 와이파이(Wi-Fi), 명함(vCard), 텍스트를 위한 브라우저 내 즉시 생성.'
    }
  },
  'qr-code-scanner': {
    en: {
      slug: 'qr-code-scanner',
      name: 'QR Code Scanner',
      shortDesc: '3-in-1 scanner: file upload, Ctrl+V clipboard paste, and live camera with smart action parsing.',
      tagline: 'Instant scan with Wi-Fi quick-connect, vCard import, and safe link preview.'
    },
    es: {
      slug: 'escaner-de-codigo-qr',
      name: 'Escáner de Códigos QR',
      shortDesc: 'Escáner 3 en 1: subida de archivo, pegar con Ctrl+V y cámara en vivo.',
      tagline: 'Escaneo instantáneo con conexión Wi-Fi rápida y vista previa de enlaces.'
    },
    pt: {
      slug: 'leitor-de-qr-code',
      name: 'Leitor de QR Code',
      shortDesc: 'Leitor 3 em 1: envio de arquivo, colar com Ctrl+V e câmera ao vivo.',
      tagline: 'Leitura instantânea com conexão rápida Wi-Fi e prévia de links seguros.'
    },
    ko: {
      slug: 'qr-코드-스캐너',
      name: 'QR 코드 스캐너',
      shortDesc: '파일 업로드, Ctrl+V 클립보드 붙여넣기, 실시간 카메라 3-in-1 스마트 스캔.',
      tagline: 'Wi-Fi 즉시 연결 및 연락처 저장 지원 비(非)서버 스캐너.'
    }
  },
  'invert-image': {
    en: {
      slug: 'invert-image',
      name: 'Invert Image',
      shortDesc: 'Real-time Canvas pixel math: photographic color inversion & high-contrast OCR binarization.',
      tagline: 'Dual modes with 1-click direct handoff to Image-to-Text OCR.'
    },
    es: {
      slug: 'invertir-imagen',
      name: 'Invertir Imagen',
      shortDesc: 'Inversión de color fotográfica y binarización de alto contraste para OCR.',
      tagline: 'Modo dual con botón de envío directo a Imagen-a-Texto.'
    },
    pt: {
      slug: 'inverter-imagem',
      name: 'Inverter Imagem',
      shortDesc: 'Inversão fotográfica de cores e binarização de alto contraste para OCR.',
      tagline: 'Modo duplo com envio em 1 clique para o OCR Imagem-para-Texto.'
    },
    ko: {
      slug: '이미지-색상-반전',
      name: '이미지 색상 반전',
      shortDesc: '사진 네거티브 반전 및 OCR 인식률 극대화를 위한 고대비 이진화.',
      tagline: '실시간 캔버스 픽셀 연산 및 이미지 글자 추출기 즉시 연동.'
    }
  },
  'image-to-pdf': {
    en: {
      slug: 'image-to-pdf',
      name: 'Image to PDF',
      shortDesc: '100% client-side PDF creation with drag-and-drop thumbnail reordering and A4/Letter presets.',
      tagline: 'Zero server upload: your confidential documents never leave your device.'
    },
    es: {
      slug: 'imagen-a-pdf',
      name: 'Imagen a PDF',
      shortDesc: 'Conversión a PDF en tu navegador con reordenamiento arrastrable y formatos A4/Carta.',
      tagline: 'Sin subidas al servidor: tus documentos privados se quedan en tu dispositivo.'
    },
    pt: {
      slug: 'imagem-para-pdf',
      name: 'Imagem para PDF',
      shortDesc: 'Conversão 100% no navegador com reordenação de miniaturas e predefinições A4/Carta.',
      tagline: 'Privacidade total: nenhuma foto é enviada a servidores externos.'
    },
    ko: {
      slug: '이미지-pdf-변환',
      name: '이미지 PDF 변환',
      shortDesc: '드래그 앤 드롭 순서 변경 및 A4/Letter 규격을 지원하는 100% 브라우저 기반 PDF 결합.',
      tagline: '서버 업로드 0%: 외부 서버로 파일이 전송되지 않는 완벽한 프라이버시.'
    }
  },
  'handwriting-to-text': {
    en: {
      slug: 'handwriting-to-text',
      name: 'Handwriting to Text',
      shortDesc: 'Adaptive thresholding and line segmentation tailored for school notes and receipts.',
      tagline: 'Specialized document cleaning with dictionary-based auto-correction.'
    },
    es: {
      slug: 'manuscrito-a-texto',
      name: 'Manuscrito a Texto',
      shortDesc: 'Segmentación de líneas y umbral adaptativo para apuntes escolares y facturas.',
      tagline: 'Limpieza especializada de notas con autocorrección ortográfica.'
    },
    pt: {
      slug: 'manuscrito-para-texto',
      name: 'Manuscrito para Texto',
      shortDesc: 'Segmentação de linhas e filtros adaptativos para anotações de aula e recibos.',
      tagline: 'Processamento especializado para escrita manual com dicionário local.'
    },
    ko: {
      slug: '손글씨-텍스트-변환',
      name: '손글씨 텍스트 변환',
      shortDesc: '필기 노트, 영수증, 필기체 인식을 위한 적응형 가우시안 필터 및 줄 분할.',
      tagline: '배경 노이즈 제거와 사전 기반 자동 교정을 적용한 손글씨 전용 추출.'
    }
  },
  'text-to-image-quote': {
    en: {
      slug: 'text-to-image-quote',
      name: 'Text to Image (Quote Generator)',
      shortDesc: 'Ray.so-style typography card designer with modern gradient backdrops and social aspect ratios.',
      tagline: 'Create aesthetic quote cards for Twitter, Instagram, and LinkedIn in seconds.'
    },
    es: {
      slug: 'texto-a-imagen-cita',
      name: 'Texto a Imagen (Creador de Citas)',
      shortDesc: 'Diseñador tipográfico estilo Ray.so con gradientes modernos y proporciones para redes.',
      tagline: 'Crea tarjetas estéticas de citas para Twitter, Instagram y LinkedIn al instante.'
    },
    pt: {
      slug: 'texto-para-imagem-citacao',
      name: 'Texto para Imagem (Gerador de Citações)',
      shortDesc: 'Designer de cartões tipográficos estilo Ray.so com gradientes modernos.',
      tagline: 'Gere artes para Twitter, Instagram e LinkedIn com tipografia refinada.'
    },
    ko: {
      slug: '텍스트-이미지-인용구-생성기',
      name: '텍스트 카드 생성기 (Ray.so 스타일)',
      shortDesc: '모던한 그라디언트 배경과 SNS 규격을 지원하는 감각적인 텍스트 카드 디자이너.',
      tagline: '인스타그램, 트위터, 링크드인을 위한 고해상도 인용구 카드 즉시 다운로드.'
    }
  }
};

export const ALL_TOOL_KEYS = [
  'image-to-text',
  'image-translator',
  'qr-code-generator',
  'qr-code-scanner',
  'invert-image',
  'image-to-pdf',
  'handwriting-to-text',
  'text-to-image-quote'
] as const;

export function getToolsForLocale(locale: SupportedLocale) {
  return ALL_TOOL_KEYS.map((key, index) => {
    const data = TOOLS_CONFIG[key][locale];
    const isClientSide = ['qr-code-generator', 'qr-code-scanner', 'invert-image', 'image-to-pdf', 'text-to-image-quote'].includes(key);
    const category = ['image-to-text', 'image-translator', 'handwriting-to-text'].includes(key)
      ? 'vision'
      : ['image-to-pdf'].includes(key)
      ? 'document'
      : 'utility';
    const status = 'active';

    return {
      id: key,
      number: index + 1,
      slug: data.slug,
      name: data.name,
      shortDesc: data.shortDesc,
      tagline: data.tagline,
      category,
      isClientSideOnly: isClientSide,
      status
    } as LocalizedTool;
  });
}
