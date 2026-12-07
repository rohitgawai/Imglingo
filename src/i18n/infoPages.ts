import type { SupportedLocale } from './tools';

export type InfoPageId =
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'disclaimer'
  | 'cookies';

export const ALL_INFO_PAGE_IDS: InfoPageId[] = [
  'about',
  'contact',
  'privacy',
  'terms',
  'disclaimer',
  'cookies',
];

export interface InfoPageMeta {
  slug: string;
  navLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  subtitle: string;
  lastUpdated?: string;
}

export const INFO_PAGES_CONFIG: Record<InfoPageId, Record<SupportedLocale, InfoPageMeta>> = {
  about: {
    en: {
      slug: 'about-us',
      navLabel: 'About Us',
      title: 'About Us — Imglingo | Free Client-Side Visual & Document Tools',
      description:
        'Learn how Imglingo delivers fast, private, 100% client-side OCR, image translation, PDF conversion, and lifetime QR code tools using open-source WebAssembly.',
      eyebrow: 'About Imglingo',
      h1: 'Built for privacy, speed, and zero server waste',
      subtitle:
        'Imglingo is a suite of free, deterministic browser utilities engineered to process your documents and images locally on your own device.',
      lastUpdated: 'December 7, 2026',
    },
    es: {
      slug: 'sobre-nosotros',
      navLabel: 'Sobre Nosotros',
      title: 'Sobre Nosotros — Imglingo | Herramientas Visuales y Documentales Privadas',
      description:
        'Conoce cómo Imglingo ofrece herramientas gratuitas de OCR, traducción de imágenes, conversión a PDF y códigos QR estáticos 100% en tu navegador.',
      eyebrow: 'Sobre Imglingo',
      h1: 'Diseñado para la privacidad, velocidad y cero servidores',
      subtitle:
        'Imglingo es una suite de utilidades gratuitas en el navegador creadas para procesar tus documentos e imágenes localmente en tu dispositivo.',
      lastUpdated: '7 de diciembre de 2026',
    },
    pt: {
      slug: 'sobre-nos',
      navLabel: 'Sobre Nós',
      title: 'Sobre Nós — Imglingo | Ferramentas Visuais e de Documentos Privadas',
      description:
        'Saiba como o Imglingo oferece ferramentas gratuitas de OCR, tradução de imagens, conversão para PDF e QR codes vitalícios 100% no seu navegador.',
      eyebrow: 'Sobre o Imglingo',
      h1: 'Feito para privacidade, velocidade e zero desperdício de servidor',
      subtitle:
        'O Imglingo é um conjunto de utilitários gratuitos no navegador projetados para processar seus documentos e imagens localmente no seu dispositivo.',
      lastUpdated: '7 de dezembro de 2026',
    },
    ko: {
      slug: '소개',
      navLabel: '소개',
      title: '소개 — Imglingo | 무료 클라이언트 사이드 이미지 및 문서 도구',
      description:
        'Imglingo가 오픈소스 WebAssembly를 통해 서버 업로드 없이 빠르고 안전한 OCR, 이미지 번역, PDF 변환 및 평생 무료 QR 코드 도구를 제공하는 방법을 알아보세요.',
      eyebrow: 'Imglingo 소개',
      h1: '개인정보 보호, 속도, 서버 낭비 제로를 위한 설계',
      subtitle:
        'Imglingo는 사용자의 기기에서 직접 문서와 이미지를 처리하도록 설계된 무료 브라우저 기반 유틸리티 모음입니다.',
      lastUpdated: '2026년 12월 7일',
    },
  },
  contact: {
    en: {
      slug: 'contact-us',
      navLabel: 'Contact Us',
      title: 'Contact Us — Imglingo Support, Feedback & Inquiries',
      description:
        'Get in touch with the Imglingo team for bug reports, feature suggestions, privacy questions, or advertising and partnership inquiries.',
      eyebrow: 'Contact & Support',
      h1: 'Get in touch with Imglingo',
      subtitle:
        'Have a question about a tool, found a bug, or need help with privacy or compliance? Reach out directly or use our message composer below.',
      lastUpdated: 'December 7, 2026',
    },
    es: {
      slug: 'contacto',
      navLabel: 'Contacto',
      title: 'Contacto — Imglingo Soporte, Sugerencias y Consultas',
      description:
        'Ponte en contacto con el equipo de Imglingo para reportar errores, sugerir funciones o realizar consultas de privacidad y publicidad.',
      eyebrow: 'Contacto y Soporte',
      h1: 'Ponte en contacto con Imglingo',
      subtitle:
        '¿Tienes alguna duda sobre una herramienta, encontraste un error o necesitas ayuda sobre privacidad? Escríbenos directamente o usa el formulario.',
      lastUpdated: '7 de diciembre de 2026',
    },
    pt: {
      slug: 'contato',
      navLabel: 'Contato',
      title: 'Contato — Imglingo Suporte, Sugestões e Parcerias',
      description:
        'Entre em contato com a equipe do Imglingo para relatar bugs, sugerir recursos ou tirar dúvidas sobre privacidade e parcerias.',
      eyebrow: 'Contato e Suporte',
      h1: 'Fale com a equipe do Imglingo',
      subtitle:
        'Tem dúvidas sobre alguma ferramenta, encontrou um erro ou precisa de informações sobre privacidade? Envie uma mensagem abaixo.',
      lastUpdated: '7 de dezembro de 2026',
    },
    ko: {
      slug: '문의하기',
      navLabel: '문의하기',
      title: '문의하기 — Imglingo 고객 지원 및 제휴 안내',
      description:
        '버그 제보, 기능 제안, 개인정보 보호 문의 또는 광고 및 파트너십 관련 문의를 위해 Imglingo 팀에 연락하세요.',
      eyebrow: '문의 및 지원',
      h1: 'Imglingo에 문의하기',
      subtitle:
        '도구 사용법, 버그 제보, 개인정보 처리 또는 기타 문의 사항이 있으시면 아래 양식이나 이메일을 통해 언제든지 연락해 주세요.',
      lastUpdated: '2026년 12월 7일',
    },
  },
  privacy: {
    en: {
      slug: 'privacy-policy',
      navLabel: 'Privacy Policy',
      title: 'Privacy Policy — Imglingo',
      description:
        'Read Imglingo’s Privacy Policy. Learn how client-side processing protects your files, how local storage works, and how cookies and Google AdSense are handled.',
      eyebrow: 'Legal & Privacy',
      h1: 'Privacy Policy',
      subtitle:
        'Your files never leave your device. This policy explains what limited technical data is used, how cookies and advertising work, and your privacy rights.',
      lastUpdated: 'December 7, 2026',
    },
    es: {
      slug: 'politica-de-privacidad',
      navLabel: 'Política de Privacidad',
      title: 'Política de Privacidad — Imglingo',
      description:
        'Lee la Política de Privacidad de Imglingo. Conoce cómo el procesamiento local protege tus archivos y cómo gestionamos cookies y Google AdSense.',
      eyebrow: 'Legal y Privacidad',
      h1: 'Política de Privacidad',
      subtitle:
        'Tus archivos nunca salen de tu dispositivo. Esta política explica qué datos técnicos limitados se utilizan, cómo funcionan las cookies y tus derechos.',
      lastUpdated: '7 de diciembre de 2026',
    },
    pt: {
      slug: 'politica-de-privacidade',
      navLabel: 'Política de Privacidade',
      title: 'Política de Privacidade — Imglingo',
      description:
        'Leia a Política de Privacidade do Imglingo. Entenda como o processamento local protege seus arquivos e como cookies e Google AdSense são tratados.',
      eyebrow: 'Legal e Privacidade',
      h1: 'Política de Privacidade',
      subtitle:
        'Seus arquivos nunca saem do seu dispositivo. Esta política explica quais dados técnicos limitados são usados, como funcionam os cookies e seus direitos.',
      lastUpdated: '7 de dezembro de 2026',
    },
    ko: {
      slug: '개인정보처리방침',
      navLabel: '개인정보처리방침',
      title: '개인정보처리방침 — Imglingo',
      description:
        'Imglingo의 개인정보처리방침을 확인하세요. 클라이언트 사이드 처리로 파일이 보호되는 방식, 로컬 스토리지, 쿠키 및 Google AdSense 정책을 안내합니다.',
      eyebrow: '법적 고지 및 개인정보',
      h1: '개인정보처리방침',
      subtitle:
        '사용자의 파일은 기기 밖으로 전송되지 않습니다. 본 방침은 제한적인 기술 정보, 쿠키 및 광고 처리 방식과 사용자의 권리를 설명합니다.',
      lastUpdated: '2026년 12월 7일',
    },
  },
  terms: {
    en: {
      slug: 'terms-of-service',
      navLabel: 'Terms of Service',
      title: 'Terms of Service — Imglingo',
      description:
        'Review Imglingo’s Terms of Service covering free access to our browser-based OCR, QR, PDF, and image tools, acceptable use, and intellectual property.',
      eyebrow: 'Legal & Terms',
      h1: 'Terms of Service',
      subtitle:
        'Clear, straightforward terms governing your free use of Imglingo’s client-side web utilities and services.',
      lastUpdated: 'December 7, 2026',
    },
    es: {
      slug: 'terminos-de-servicio',
      navLabel: 'Términos de Servicio',
      title: 'Términos de Servicio — Imglingo',
      description:
        'Consulta los Términos de Servicio de Imglingo sobre el uso gratuito de nuestras herramientas en el navegador, uso aceptable y propiedad intelectual.',
      eyebrow: 'Legal y Términos',
      h1: 'Términos de Servicio',
      subtitle:
        'Condiciones claras y transparentes que rigen el uso gratuito de las utilidades web de Imglingo.',
      lastUpdated: '7 de diciembre de 2026',
    },
    pt: {
      slug: 'termos-de-servico',
      navLabel: 'Termos de Serviço',
      title: 'Termos de Serviço — Imglingo',
      description:
        'Consulte os Termos de Serviço do Imglingo sobre o uso gratuito de nossas ferramentas no navegador, uso aceitável e propriedade intelectual.',
      eyebrow: 'Legal e Termos',
      h1: 'Termos de Serviço',
      subtitle:
        'Termos claros e diretos que regem o uso gratuito das ferramentas web do Imglingo.',
      lastUpdated: '7 de dezembro de 2026',
    },
    ko: {
      slug: '이용약관',
      navLabel: '이용약관',
      title: '이용약관 — Imglingo',
      description:
        'Imglingo의 브라우저 기반 OCR, QR, PDF 및 이미지 도구의 무료 이용, 허용되는 사용 범위 및 지식재산권에 관한 이용약관을 확인하세요.',
      eyebrow: '법적 고지 및 약관',
      h1: '이용약관',
      subtitle:
        'Imglingo의 클라이언트 사이드 웹 유틸리티 무료 이용에 적용되는 명확하고 투명한 약관입니다.',
      lastUpdated: '2026년 12월 7일',
    },
  },
  disclaimer: {
    en: {
      slug: 'disclaimer',
      navLabel: 'Disclaimer',
      title: 'Disclaimer — Imglingo',
      description:
        'Important disclaimer regarding OCR text accuracy, QR code print verification, document conversion results, and external links on Imglingo.',
      eyebrow: 'Legal & Notices',
      h1: 'Disclaimer',
      subtitle:
        'Important information about tool accuracy, local processing limitations, and responsible verification of generated outputs.',
      lastUpdated: 'December 7, 2026',
    },
    es: {
      slug: 'aviso-legal',
      navLabel: 'Aviso Legal',
      title: 'Aviso Legal y Descargo — Imglingo',
      description:
        'Información importante sobre la precisión del OCR, verificación de códigos QR antes de imprimir, conversión de documentos y enlaces externos en Imglingo.',
      eyebrow: 'Legal y Avisos',
      h1: 'Aviso Legal y Descargo de Responsabilidad',
      subtitle:
        'Información importante sobre la precisión de las herramientas, limitaciones del procesamiento local y verificación de resultados.',
      lastUpdated: '7 de diciembre de 2026',
    },
    pt: {
      slug: 'aviso-legal',
      navLabel: 'Aviso Legal',
      title: 'Aviso Legal — Imglingo',
      description:
        'Aviso importante sobre a precisão do OCR, verificação de QR codes antes da impressão, resultados de conversão de documentos e links externos no Imglingo.',
      eyebrow: 'Legal e Avisos',
      h1: 'Aviso Legal e Isenção de Responsabilidade',
      subtitle:
        'Informações importantes sobre a precisão das ferramentas, limitações do processamento local e verificação dos arquivos gerados.',
      lastUpdated: '7 de dezembro de 2026',
    },
    ko: {
      slug: '면책조항',
      navLabel: '면책조항',
      title: '면책조항 — Imglingo',
      description:
        'Imglingo의 OCR 텍스트 인식 정확도, QR 코드 인쇄 전 테스트, 문서 변환 결과 및 외부 링크에 관한 중요 면책 안내입니다.',
      eyebrow: '법적 고지',
      h1: '면책조항',
      subtitle:
        '도구 결과의 정확성, 로컬 처리의 한계 및 생성된 결과물의 사전 검증에 관한 중요 안내입니다.',
      lastUpdated: '2026년 12월 7일',
    },
  },
  cookies: {
    en: {
      slug: 'cookie-policy',
      navLabel: 'Cookie Policy',
      title: 'Cookie Policy — Imglingo',
      description:
        'Understand how Imglingo uses browser localStorage for tool history and how third-party advertising cookies such as Google AdSense operate.',
      eyebrow: 'Cookies & Storage',
      h1: 'Cookie Policy',
      subtitle:
        'Transparent details on browser local storage, essential preferences, and third-party advertising cookies.',
      lastUpdated: 'December 7, 2026',
    },
    es: {
      slug: 'politica-de-cookies',
      navLabel: 'Política de Cookies',
      title: 'Política de Cookies — Imglingo',
      description:
        'Comprende cómo Imglingo utiliza el almacenamiento local del navegador y cómo operan las cookies de terceros como Google AdSense.',
      eyebrow: 'Cookies y Almacenamiento',
      h1: 'Política de Cookies',
      subtitle:
        'Detalles transparentes sobre el almacenamiento local en tu navegador, preferencias y cookies de publicidad de terceros.',
      lastUpdated: '7 de diciembre de 2026',
    },
    pt: {
      slug: 'politica-de-cookies',
      navLabel: 'Política de Cookies',
      title: 'Política de Cookies — Imglingo',
      description:
        'Entenda como o Imglingo usa o armazenamento local do navegador e como funcionam os cookies de terceiros, incluindo o Google AdSense.',
      eyebrow: 'Cookies e Armazenamento',
      h1: 'Política de Cookies',
      subtitle:
        'Detalhes transparentes sobre armazenamento local no navegador, preferências e cookies de publicidade de terceiros.',
      lastUpdated: '7 de dezembro de 2026',
    },
    ko: {
      slug: '쿠키-정책',
      navLabel: '쿠키 정책',
      title: '쿠키 정책 — Imglingo',
      description:
        'Imglingo가 브라우저 로컬 스토리지를 사용하는 방식과 Google AdSense 등 제3자 광고 쿠키의 작동 방식을 안내합니다.',
      eyebrow: '쿠키 및 저장소',
      h1: '쿠키 정책',
      subtitle:
        '브라우저 로컬 스토리지, 필수 설정 및 제3자 광고 쿠키에 대한 투명한 안내입니다.',
      lastUpdated: '2026년 12월 7일',
    },
  },
};

export function getInfoPageUrl(pageId: InfoPageId, locale: SupportedLocale): string {
  const entry = INFO_PAGES_CONFIG[pageId];
  const slug = entry[locale]?.slug ?? entry.en.slug;
  return `/${locale}/${slug}/`;
}

export function getInfoPageBySlug(slug: string, locale: SupportedLocale): InfoPageId | null {
  for (const id of ALL_INFO_PAGE_IDS) {
    if (INFO_PAGES_CONFIG[id][locale].slug === slug) {
      return id;
    }
  }
  for (const id of ALL_INFO_PAGE_IDS) {
    if (INFO_PAGES_CONFIG[id].en.slug === slug) {
      return id;
    }
  }
  return null;
}

export function getInfoPageJsonLd(
  pageId: InfoPageId,
  locale: SupportedLocale,
  canonicalUrl: string
): Record<string, unknown>[] {
  const meta = INFO_PAGES_CONFIG[pageId][locale];
  const pageType =
    pageId === 'about'
      ? 'AboutPage'
      : pageId === 'contact'
        ? 'ContactPage'
        : 'WebPage';

  const homeUrl = `https://imglingo.com/${locale}/`;

  return [
    {
      '@context': 'https://schema.org',
      '@type': pageType,
      name: meta.title,
      description: meta.description,
      url: canonicalUrl,
      inLanguage: locale,
      isPartOf: {
        '@type': 'WebSite',
        name: 'Imglingo',
        url: 'https://imglingo.com',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Imglingo',
          item: homeUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: meta.navLabel,
          item: canonicalUrl,
        },
      ],
    },
  ];
}
