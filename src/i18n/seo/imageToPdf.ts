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

export interface ImageToPdfSeoData {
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

export const IMAGE_TO_PDF_SEO: Record<SupportedLocale, ImageToPdfSeoData> = {
  en: {
    title: 'Image to PDF Converter Free — JPG & Photo to PDF Online | Imglingo',
    description:
      'Free image to PDF & JPG to PDF converter. Combine photos into one PDF with drag-and-drop reordering, A4/Letter & Fit to Image—100% private in your browser, no limits.',
    h1: 'Image to PDF Converter Online Free',
    subtitle:
      'Convert JPG, PNG, WEBP, or photos to PDF in seconds. Reorder pages, pick A4, Letter, or Fit to Image, and merge or export as ZIP—100% private in your browser with zero server uploads.',
    badgeText: '100% Free • No Server Uploads • Unlimited Images • A4 / Letter / Fit',
    whySectionTitle: 'Why Choose Imglingo Over Server-Based JPG to PDF Sites?',
    whySectionSubtitle:
      'Popular PDF websites upload your private IDs, receipts, and photos to remote servers and cap how many tasks you can run for free. Imglingo runs 100% inside your browser.',
    comparisonHeaders: {
      feature: 'Feature',
      imglingo: 'Imglingo (100% Private)',
      competitors: 'Server-Based PDF Sites',
    },
    comparisonRows: [
      {
        feature: 'Document Privacy',
        imglingo: '100% client-side—photos never leave your device',
        competitors: 'Files uploaded to external cloud servers',
      },
      {
        feature: 'Daily Task & File Limits',
        imglingo: 'Unlimited conversions, zero paywalls',
        competitors: 'Free tier caps tasks, file count, or batch size',
      },
      {
        feature: 'Conversion Speed',
        imglingo: 'Instant local generation (no upload/download queue)',
        competitors: 'Wait for upload, server queue, then download',
      },
      {
        feature: 'Page Layout & Reordering',
        imglingo: 'Drag-and-drop reorder, A4 / Letter / Fit, Margins, Merge or ZIP',
        competitors: 'Basic features often gated behind Pro plans',
      },
      {
        feature: 'Sign-up & Ads',
        imglingo: 'No account, zero watermarks, zero ads',
        competitors: 'Frequent upgrade prompts and ads',
      },
    ],
    howToTitle: 'How to Convert Image to PDF in 3 Easy Steps',
    howToSteps: [
      {
        title: '1. Upload Multiple Photos or JPGs',
        desc: 'Drag and drop PNG, JPG, WEBP, BMP, or GIF files—or tap Upload Files on mobile. Add as many pages as you need.',
      },
      {
        title: '2. Reorder Pages & Set A4, Letter, or Fit Size',
        desc: 'Drag thumbnails into the exact order you want, choose Portrait or Landscape, set margins, and choose to merge into one PDF or export separate PDFs.',
      },
      {
        title: '3. Generate & Download Your PDF Instantly',
        desc: 'Click Convert to PDF. Your PDF is built locally in milliseconds with full image clarity and zero watermarks.',
      },
    ],
    crossLinkNote: 'Need to copy or extract text from your scanned photos instead?',
    crossLinkLabel: 'Try Image to Text (OCR) Free →',
    faqTitle: 'Image to PDF Converter — Frequently Asked Questions',
    faqSubtitle: 'Answers to common questions about converting JPGs, PNGs, and mobile photos to PDF for free.',
    faqs: [
      {
        question: 'What is the best photo to PDF converter?',
        answer:
          'The best photo to PDF converter keeps your files private on your own device, preserves image clarity, lets you reorder pages freely, and has no daily limits—exactly how Imglingo works.',
      },
      {
        question: 'How do I preserve image quality in PDF?',
        answer:
          'Select "Fit to Image Size" with "No Margin" in the page size options. Imglingo embeds your original image resolution directly into the PDF without unnecessary server re-compression.',
      },
      {
        question: 'Can an image be saved as a PDF?',
        answer:
          'Yes. Any JPG, PNG, WEBP, BMP, or GIF image can be saved as a standard PDF—either one image per PDF or multiple images merged into a single multi-page PDF.',
      },
      {
        question: 'How to convert a photo to PDF for free?',
        answer:
          'Drop your photo into Imglingo, choose A4, US Letter, or Fit to Image, and click Convert. There are no fees, watermarks, or sign-up requirements.',
      },
      {
        question: 'Where can I convert a photo to PDF for free?',
        answer:
          'Right here on Imglingo. Everything runs in your browser on Windows, Mac, iPhone, or Android with zero uploads to external servers.',
      },
      {
        question: 'How to convert picture to PDF on mobile phone?',
        answer:
          'Open this page on your iPhone or Android browser, tap Upload Files to pick photos from your camera roll, reorder them if needed, and download your PDF directly to your phone.',
      },
      {
        question: 'How can I convert an image to a 100kb PDF?',
        answer:
          'The PDF file size closely matches the size of the images you put in it. To keep your PDF near 100KB, use a compressed JPG (under 90KB) before uploading and choose Fit to Image Size.',
      },
      {
        question: 'What is the best free image converter?',
        answer:
          'Imglingo offers a full suite of 100% client-side image tools—including Image to PDF, Image to Text (OCR), Invert Image, and Image Translator—all free without ads or accounts.',
      },
      {
        question: 'Is there any free image to PDF converter without limits?',
        answer:
          'Yes. Imglingo has no daily task caps, no file-count paywalls, and no watermarks because your own browser generates the PDF locally.',
      },
    ],
  },
  pt: {
    title: 'Converter Imagem para PDF Grátis — JPG e Foto em PDF | Imglingo',
    description:
      'Conversor de imagem para PDF e JPG em PDF grátis. Junte fotos e PNG para PDF com reordenação, A4/Carta e privacidade total no navegador—sem cadastro e sem limites.',
    h1: 'Converter Imagem para PDF Online Grátis',
    subtitle:
      'Transforme fotos, JPG e PNG em PDF em segundos. Reordene páginas, escolha A4, Carta ou Ajustar à Imagem e baixe um PDF único ou vários em ZIP—100% privado no navegador.',
    badgeText: '100% Grátis • Sem Envio ao Servidor • Fotos Ilimitadas • A4 / Carta / Fit',
    whySectionTitle: 'Por que escolher o Imglingo em vez de sites que enviam seus arquivos para a nuvem?',
    whySectionSubtitle:
      'Conversores tradicionais enviam documentos pessoais, RG e comprovantes para servidores externos e limitam tarefas gratuitas por dia. No Imglingo tudo fica no seu aparelho.',
    comparisonHeaders: {
      feature: 'Recurso',
      imglingo: 'Imglingo (100% Local)',
      competitors: 'Sites com Servidor Externo',
    },
    comparisonRows: [
      {
        feature: 'Privacidade dos Documentos',
        imglingo: '100% no navegador—suas fotos nunca saem do aparelho',
        competitors: 'Arquivos enviados para servidores de terceiros',
      },
      {
        feature: 'Limites Diários e Planos Pagos',
        imglingo: 'Conversões ilimitadas, zero paywall',
        competitors: 'Limita quantidade de arquivos ou tarefas por hora',
      },
      {
        feature: 'Velocidade',
        imglingo: 'Geração imediata sem fila de upload',
        competitors: 'Depende de upload, processamento e download',
      },
      {
        feature: 'Reordenação e Formatos',
        imglingo: 'Arraste para ordenar, A4 / Carta / Fit, Margens e ZIP',
        competitors: 'Recursos avançados restritos ao plano Pro',
      },
      {
        feature: 'Cadastro e Anúncios',
        imglingo: 'Sem cadastro, sem marca d’água, zero anúncios',
        competitors: 'Anúncios e pedidos constantes de assinatura',
      },
    ],
    howToTitle: 'Como Transformar Foto e JPG em PDF em 3 Passos',
    howToSteps: [
      {
        title: '1. Envie suas Fotos, JPG ou PNG',
        desc: 'Arraste várias imagens ou toque em Carregar Arquivos no celular. Aceita PNG, JPG, WEBP, BMP e GIF.',
      },
      {
        title: '2. Ordene as Páginas e Escolha A4 ou Ajustar',
        desc: 'Arraste as miniaturas na ordem correta, defina Retrato ou Paisagem, margens e se deseja unir tudo em 1 PDF.',
      },
      {
        title: '3. Baixe seu PDF Instantaneamente',
        desc: 'Clique para gerar o PDF localmente em milissegundos, mantendo a nitidez original e sem marca d’água.',
      },
    ],
    crossLinkNote: 'Precisa copiar ou extrair texto de fotos ou documentos escaneados?',
    crossLinkLabel: 'Usar Imagem para Texto (OCR) Grátis →',
    faqTitle: 'Imagem para PDF — Perguntas Frequentes (FAQ)',
    faqSubtitle: 'Tire dúvidas sobre como converter JPG, PNG e fotos do celular em PDF gratuitamente.',
    faqs: [
      {
        question: 'Qual é o melhor conversor de foto para PDF?',
        answer:
          'O melhor conversor é aquele que gera o PDF diretamente no seu dispositivo sem enviar documentos pessoais para servidores, mantém a qualidade da foto e não impõe limites diários—como o Imglingo.',
      },
      {
        question: 'Como manter a qualidade da imagem no PDF?',
        answer:
          'Escolha o tamanho "Ajustar à Imagem" (Fit) e "Sem Margem". O Imglingo incorpora a resolução original da sua foto sem compressão destrutiva.',
      },
      {
        question: 'Uma imagem pode ser salva como PDF?',
        answer:
          'Sim. Qualquer arquivo JPG, PNG, WEBP, BMP ou GIF pode ser salvo em PDF individualmente ou unido em um único documento com várias páginas.',
      },
      {
        question: 'Como converter uma foto em PDF gratuitamente?',
        answer:
          'Envie sua foto no Imglingo, escolha A4, Carta ou Ajustar à Imagem e clique em gerar PDF. É 100% grátis e sem marca d’água.',
      },
      {
        question: 'Onde posso converter foto para PDF de graça?',
        answer:
          'Aqui mesmo no Imglingo, direto no navegador do computador, iPhone ou Android, sem precisar instalar programas nem criar conta.',
      },
      {
        question: 'Como transformar foto em PDF pelo celular?',
        answer:
          'Acesse esta página no navegador do seu celular, toque em Carregar Arquivos para escolher as fotos da galeria, ordene as páginas e baixe o PDF pronto.',
      },
      {
        question: 'Como converter uma imagem para um PDF de 100KB?',
        answer:
          'O tamanho final do PDF depende diretamente do peso das imagens enviadas. Para gerar um PDF por volta de 100KB, use uma imagem JPG já comprimida (abaixo de 90KB) e selecione Ajustar à Imagem.',
      },
      {
        question: 'Qual é o melhor conversor de imagens gratuito?',
        answer:
          'O Imglingo reúne ferramentas gratuitas que rodam direto no navegador—como Imagem para PDF, Imagem para Texto (OCR), Inverter Imagem e Tradutor de Imagens—sem anúncios.',
      },
      {
        question: 'Existe algum conversor de imagem para PDF grátis e sem limites?',
        answer:
          'Sim. No Imglingo não há limite diário de conversões nem bloqueio por quantidade de páginas porque tudo é processado no seu próprio navegador.',
      },
    ],
  },
  es: {
    title: 'Convertir Imagen a PDF Gratis — Pasar JPG y Fotos a PDF | Imglingo',
    description:
      'Conversor de imagen a PDF y JPG a PDF gratis. Une fotos en un PDF con ordenamiento arrastrable, A4/Carta y 100% privado en tu navegador—sin subir archivos ni límites.',
    h1: 'Convertir Imagen a PDF Online Gratis',
    subtitle:
      'Pasa de imagen a PDF y convierte fotos JPG o PNG a PDF al instante. Reordena páginas, elige A4, Carta o Ajustar a Imagen y descarga un PDF único o en ZIP—sin subir nada a servidores.',
    badgeText: '100% Gratis • Sin Subidas al Servidor • Ilimitado • A4 / Carta / Fit',
    whySectionTitle: '¿Por qué elegir Imglingo frente a webs que suben tus archivos?',
    whySectionSubtitle:
      'Los conversores tradicionales suben tus fotos, DNI o facturas a servidores externos y limitan las tareas diarias. Imglingo crea el PDF localmente en tu dispositivo.',
    comparisonHeaders: {
      feature: 'Característica',
      imglingo: 'Imglingo (100% Privado)',
      competitors: 'Webs con Servidor Externo',
    },
    comparisonRows: [
      {
        feature: 'Privacidad de Archivos',
        imglingo: '100% en tu navegador—tus fotos nunca salen del equipo',
        competitors: 'Archivos subidos a servidores externos',
      },
      {
        feature: 'Límites Diarios y Suscripciones',
        imglingo: 'Conversiones ilimitadas, cero muros de pago',
        competitors: 'Limita archivos o tareas gratis al día',
      },
      {
        feature: 'Velocidad de Conversión',
        imglingo: 'Generación instantánea sin colas de subida',
        competitors: 'Espera de subida y procesamiento en la nube',
      },
      {
        feature: 'Orden y Formatos',
        imglingo: 'Reordena arrastrando, A4 / Carta / Fit, Márgenes y ZIP',
        competitors: 'Opciones avanzadas restringidas a Pro',
      },
      {
        feature: 'Registro y Anuncios',
        imglingo: 'Sin registro, sin marcas de agua, cero anuncios',
        competitors: 'Anuncios y avisos de pago constantes',
      },
    ],
    howToTitle: 'Cómo Pasar de Imagen a PDF en 3 Pasos',
    howToSteps: [
      {
        title: '1. Sube tus Fotos, JPG o PNG',
        desc: 'Arrastra varias imágenes o pulsa Subir Archivos desde el móvil. Compatible con PNG, JPG, WEBP, BMP y GIF.',
      },
      {
        title: '2. Ordena Páginas y Elige A4, Carta o Ajustar',
        desc: 'Arrastra las miniaturas para ordenarlas, ajusta orientación Vertical u Horizontal, márgenes y unión en un solo PDF.',
      },
      {
        title: '3. Descarga tu PDF al Instante',
        desc: 'Genera el PDF localmente en milisegundos con máxima nitidez y sin marcas de agua.',
      },
    ],
    crossLinkNote: '¿Necesitas extraer o copiar el texto de tus fotos escaneadas?',
    crossLinkLabel: 'Probar Imagen a Texto (OCR) Gratis →',
    faqTitle: 'Convertidor de Imagen a PDF — Preguntas Frecuentes',
    faqSubtitle: 'Respuestas rápidas sobre cómo convertir fotos, JPG y capturas a PDF gratis desde PC o móvil.',
    faqs: [
      {
        question: '¿Cuál es el mejor convertidor de fotos a PDF?',
        answer:
          'El mejor convertidor protege tu privacidad creando el PDF en tu propio navegador sin subir documentos a servidores, mantiene la nitidez original y no tiene límites diarios, como Imglingo.',
      },
      {
        question: '¿Cómo conservar la calidad de la imagen en el PDF?',
        answer:
          'Selecciona "Ajustar a Imagen" (Fit) y "Sin Margen". Imglingo incrusta la resolución original de tu fotografía sin recompresiones agresivas.',
      },
      {
        question: '¿Se puede guardar una imagen como PDF?',
        answer:
          'Sí. Puedes guardar cualquier imagen JPG, PNG, WEBP, BMP o GIF como PDF individual o unir varias fotos en un único archivo PDF multipágina.',
      },
      {
        question: '¿Cómo convertir una foto a PDF gratis?',
        answer:
          'Sube tu foto a Imglingo, elige formato A4, Carta o Ajustar a Imagen y descarga tu PDF en segundos sin pagar ni registrarte.',
      },
      {
        question: '¿Dónde puedo convertir una foto a PDF gratis?',
        answer:
          'Aquí mismo en Imglingo, directamente desde tu navegador en Windows, Mac, iPhone o Android sin instalar aplicaciones.',
      },
      {
        question: '¿Cómo pasar una imagen a PDF en el móvil?',
        answer:
          'Abre esta página en el navegador de tu teléfono, pulsa Subir Archivos para elegir fotos de tu galería, ordénalas si lo necesitas y descarga el PDF.',
      },
      {
        question: '¿Cómo puedo convertir una imagen a un PDF de 100KB?',
        answer:
          'El peso del PDF depende directamente del tamaño de las imágenes originales. Para lograr un PDF cercano a 100KB, usa un JPG comprimido (menor a 90KB) y elige Ajustar a Imagen.',
      },
      {
        question: '¿Cuál es el mejor conversor de imágenes gratis?',
        answer:
          'Imglingo ofrece herramientas gratuitas 100% en el navegador—Imagen a PDF, Imagen a Texto (OCR), Invertir Imagen y Traductor de Imágenes—sin anuncios ni registro.',
      },
      {
        question: '¿Existe algún convertidor de imagen a PDF gratis y sin límites?',
        answer:
          'Sí. Imglingo no impone límites diarios ni de páginas porque tu propio navegador genera el archivo PDF localmente.',
      },
    ],
  },
  ko: {
    title: '이미지 PDF 변환기 — 사진·JPG PDF 무료 만들기 | Imglingo',
    description:
      '무료 이미지·사진·JPG PDF 변환 사이트. 여러 장의 사진을 드래그로 순서 정렬해 A4·Letter·원본 크기 PDF로 즉시 병합하세요. 서버 전송 없음, 아이폰·PC 완벽 지원.',
    h1: '이미지 · 사진 PDF 변환기 (무료 PDF 만들기)',
    subtitle:
      'JPG, PNG, WEBP 이미지를 고화질 PDF 파일로 즉시 변환하세요. 페이지 순서 드래그 정렬, A4/Letter/원본 맞춤, 단일 PDF 병합 및 ZIP 저장까지 서버 업로드 없이 100% 안전합니다.',
    badgeText: '100% 무료 • 서버 업로드 없음 • 무제한 병합 • A4 / Letter / 원본 크기',
    whySectionTitle: '서버 업로드 방식의 PDF 사이트보다 Imglingo가 더 안전한 이유',
    whySectionSubtitle:
      '기존 PDF 사이트는 신분증·계약서·영수증 사진을 외부 서버로 업로드하며 무료 횟수를 제한합니다. Imglingo는 브라우저 내부에서 즉시 PDF를 생성합니다.',
    comparisonHeaders: {
      feature: '기능 비교',
      imglingo: 'Imglingo (100% 브라우저 처리)',
      competitors: '일반 서버 업로드 사이트',
    },
    comparisonRows: [
      {
        feature: '문서 개인정보 보안',
        imglingo: '100% 로컬 생성—사진이 외부 서버로 전송되지 않음',
        competitors: '외부 클라우드 서버로 파일 업로드 필요',
      },
      {
        feature: '일일 횟수 · 장수 제한',
        imglingo: '횟수·개수 제한 없이 무제한 무료',
        competitors: '무료 사용자 일일 작업 수 및 용량 제한',
      },
      {
        feature: '변환 속도',
        imglingo: '업로드 대기 없이 0.1초 만에 즉시 생성',
        competitors: '서버 업로드 → 대기 → 재다운로드 소요',
      },
      {
        feature: '페이지 정렬 및 용지 설정',
        imglingo: '드래그 순서 변경, A4 / Letter / 원본 맞춤, 여백 설정',
        competitors: '일부 고급 옵션 유료 결제 필요',
      },
      {
        feature: '회원가입 및 광고',
        imglingo: '가입 없음, 워터마크 없음, 광고 없음',
        competitors: '광고 및 유료 구독 팝업 노출',
      },
    ],
    howToTitle: '3단계로 사진·JPG를 PDF 파일로 만드는 방법',
    howToSteps: [
      {
        title: '1. 여러 장의 사진 또는 JPG 업로드',
        desc: 'PC에서 이미지를 끌어다 놓거나 아이폰·안드로이드에서 파일 선택으로 PNG, JPG, WEBP, GIF를 불러오세요.',
      },
      {
        title: '2. 페이지 순서 정렬 및 A4·원본 크기 설정',
        desc: '썸네일을 드래그해 순서를 맞추고, 세로/가로 방향, 여백, 하나의 PDF로 합치기 여부를 선택하세요.',
      },
      {
        title: '3. 고화질 PDF 즉시 생성 및 저장',
        desc: '변환 버튼을 누르면 화질 손실과 워터마크 없이 브라우저에서 바로 PDF 파일이 다운로드됩니다.',
      },
    ],
    crossLinkNote: 'PDF로 만드는 대신 스캔한 이미지에서 글자만 복사하고 싶으신가요?',
    crossLinkLabel: '무료 이미지 텍스트 추출기 (OCR) 바로가기 →',
    faqTitle: '이미지 PDF 변환 — 자주 묻는 질문 (FAQ)',
    faqSubtitle: '아이폰 사진 PDF 변환, 화질 유지, 100KB 용량 줄이기 등 궁금한 점을 확인하세요.',
    faqs: [
      {
        question: '가장 좋은 무료 사진 PDF 변환기는 무엇인가요?',
        answer:
          '신분증이나 개인 사진이 외부 서버로 전송되지 않고, 원본 화질을 유지하며, 일일 횟수 제한 없이 페이지 순서를 자유롭게 정할 수 있는 Imglingo 같은 브라우저 기반 도구가 가장 안전하고 편리합니다.',
      },
      {
        question: 'PDF로 변환할 때 이미지 화질을 그대로 유지하려면 어떻게 하나요?',
        answer:
          '용지 크기 옵션에서 "원본 이미지 크기에 맞춤(Fit)"과 "여백 없음"을 선택하면 불필요한 리사이징 없이 원본 해상도 그대로 PDF에 저장됩니다.',
      },
      {
        question: '일반 이미지 파일도 PDF로 저장할 수 있나요?',
        answer:
          '네. JPG, PNG, WEBP, BMP, GIF 등 모든 이미지를 낱장 PDF 또는 여러 장이 합쳐진 다중 페이지 PDF로 저장할 수 있습니다.',
      },
      {
        question: '무료로 사진을 PDF로 변환하려면 어떻게 하나요?',
        answer:
          'Imglingo에 사진을 올리고 A4·Letter·원본 맞춤을 고른 뒤 변환 버튼을 누르면 가입이나 결제 없이 즉시 PDF가 생성됩니다.',
      },
      {
        question: '어디에서 설치 없이 무료로 사진 PDF 변환을 할 수 있나요?',
        answer:
          '별도 프로그램 설치 없이 바로 이 Imglingo 페이지에서 Windows, Mac, 아이폰, 안드로이드 모두 무료로 변환할 수 있습니다.',
      },
      {
        question: '아이폰이나 스마트폰에서 사진 PDF 변환은 어떻게 하나요?',
        answer:
          '아이폰 사파리나 안드로이드 크롬에서 이 페이지에 접속해 사진첩의 이미지를 선택하고, 순서를 맞춘 뒤 PDF를 바로 기기에 저장하세요.',
      },
      {
        question: '이미지를 100KB 이하의 가벼운 PDF로 만들 수 있나요?',
        answer:
          'PDF 파일 용량은 넣는 이미지 파일 크기에 비례합니다. 100KB 내외의 PDF가 필요하다면 먼저 JPG 이미지를 90KB 이하로 압축해 올린 뒤 "원본 크기 맞춤"으로 변환하세요.',
      },
      {
        question: '가장 좋은 무료 이미지 변환 사이트는 무엇인가요?',
        answer:
          'Imglingo는 이미지 PDF 변환, 이미지 텍스트 추출(OCR), 색상 반전, 이미지 번역 등 필수 시각 도구를 광고·가입 없이 모두 무료로 제공합니다.',
      },
      {
        question: '횟수 제한 없는 완전 무료 이미지 PDF 변환기가 있나요?',
        answer:
          '네. Imglingo는 사용자의 브라우저에서 직접 PDF를 생성하므로 일일 횟수 제한이나 장수 제한 없이 평생 무료로 사용할 수 있습니다.',
      },
    ],
  },
};

export function getImageToPdfJsonLd(locale: SupportedLocale, canonicalUrl: string) {
  const seo = IMAGE_TO_PDF_SEO[locale];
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
        '100% client-side JPG, PNG, WEBP to PDF conversion',
        'Drag-and-drop page reordering',
        'A4, US Letter, and Fit to Image Size presets',
        'Merge into single PDF or export individual PDFs as ZIP',
        'No server uploads, no daily limits, no watermarks',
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
