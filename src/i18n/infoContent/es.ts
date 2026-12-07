import type { LocaleInfoContent } from './types';

export const ES_INFO_CONTENT: LocaleInfoContent = {
  lastUpdatedLabel: 'Última actualización',
  homeBreadcrumb: 'Inicio',
  relatedPagesTitle: 'Más Información y Páginas Legales',

  about: {
    sections: [
      {
        heading: 'Nuestra Misión: Herramientas Documentales Rápidas y Privadas',
        paragraphs: [
          'Imglingo nació para resolver una frustración común con las utilidades en línea actuales: tareas sencillas como extraer texto de una captura de pantalla, generar un código QR estático o unir imágenes en un PDF no deberían obligarte a subir archivos privados a servidores remotos, crear una cuenta ni enfrentarte a muros de pago.',
          'Cada herramienta de Imglingo se ejecuta directamente dentro de tu navegador web mediante bibliotecas deterministas y de código abierto en WebAssembly (WASM) y JavaScript. Cuando cargas una factura, un recibo, una nota escrita a mano o una fotografía, los píxeles permanecen estrictamente en la memoria de tu dispositivo y nunca se envían a un servidor externo.',
        ],
        callout: {
          title: 'Arquitectura 100% del Lado del Cliente',
          body: 'Dado que el procesamiento ocurre en tu propia CPU dentro del entorno seguro del navegador, Imglingo opera sin servidores de procesamiento de archivos, sin colas de espera y sin riesgo de filtraciones en la nube.',
        },
      },
      {
        heading: 'Por Qué Importa el Procesamiento Determinista 100% Sin IA',
        paragraphs: [
          'Muchas herramientas modernas envían incluso tareas básicas a costosas APIs de IA generativa, lo que introduce alucinaciones impredecibles, colas lentas y límites de uso que fuerzan suscripciones. Imglingo adopta un enfoque de ingeniería diferente basado en motores deterministas de visión por computadora y documentos.',
        ],
        bullets: [
          'Tesseract v5 y Preprocesamiento OpenCV: Impulsan Imagen a Texto (OCR), Manuscrito a Texto y Traductor de Imágenes con normalización de contraste, binarización adaptativa y exportación de tablas a Texto Plano, Markdown, HTML, CSV y DOCX.',
          'Inpainting Telea y Capas Editables: Nuestro Traductor de Imágenes reconstruye fondos limpios detrás del texto detectado antes de renderizar capas de texto traducido editables.',
          'Motores QR Estáticos Vectoriales y Raster: Con tecnología de qrcode y jsQR, el Generador de Códigos QR crea códigos permanentes que nunca caducan (URL, Wi-Fi, vCard, Texto, Correo, SMS) sin rastreo de redirecciones.',
          'Flujos PDF y Canvas en el Navegador: Basados en pdf-lib y HTML5 Canvas para crear PDFs sin pérdida, invertir negativos fotográficos, binarizar escaneos y diseñar tarjetas de citas tipográficas.',
        ],
      },
      {
        heading: 'Nuestras 8 Utilidades Principales',
        paragraphs: [
          'Imglingo reúne ocho herramientas especializadas diseñadas para estudiantes, desarrolladores, investigadores, diseñadores y profesionales de oficina en inglés, español, portugués y coreano:',
        ],
        bullets: [
          'Imagen a Texto (OCR) — Extrae texto limpio y tablas estructuradas de capturas, escaneos y documentos en más de 100 idiomas.',
          'Traductor de Imágenes — Detecta texto en imágenes, reconstruye el fondo limpiamente y edita la traducción.',
          'Generador de Códigos QR — Crea códigos QR estáticos de por vida con colores personalizados, logotipos centrales, marcos y exportación SVG o PNG HD.',
          'Escáner de Códigos QR — Lee códigos QR al instante desde archivos, portapapeles o cámara en vivo.',
          'Invertir Imagen y Binarizar — Convierte negativos fotográficos o aplica umbral de Otsu para optimizar escaneos antes del OCR.',
          'Imagen a PDF — Combina múltiples imágenes en documentos PDF listos para imprimir con tamaños y márgenes personalizados.',
          'Manuscrito a Texto — Preprocesa apuntes manuscritos y pizarras con filtros dedicados para un OCR más limpio.',
          'Texto a Imagen de Cita — Diseña gráficos tipográficos nítidos y compartibles con paletas y proporciones cuidadas.',
        ],
      },
      {
        heading: 'Sostenible y Gratis para Siempre',
        paragraphs: [
          'Al eliminar los costos de GPU y almacenamiento en la nube, Imglingo puede seguir siendo gratuito para todos sin bloquear formatos esenciales como CSV, Markdown, DOCX o SVG tras suscripciones. El mantenimiento y alojamiento del sitio se financian mediante publicidad no intrusiva y el apoyo de la comunidad.',
          'Si tienes sugerencias de nuevas herramientas o mejoras, puedes escribirnos a través de nuestra página de Contacto.',
        ],
      },
    ],
  },

  privacy: {
    sections: [
      {
        heading: '1. Resumen y Compromiso Fundamental de Privacidad',
        paragraphs: [
          'En Imglingo (accesible en https://imglingo.com), proteger tu privacidad es la base de nuestra arquitectura de software. A diferencia de los convertidores en la nube tradicionales, Imglingo está diseñado como una aplicación web del lado del cliente.',
          'Esta Política de Privacidad explica qué información se recopila (y cuál no) cuando visitas Imglingo, cómo se utiliza el almacenamiento local de tu navegador y cómo operan servicios de terceros como Google AdSense.',
        ],
        callout: {
          title: 'Cero Subida de Archivos',
          body: 'Las imágenes, PDFs, datos QR y documentos procesados con las herramientas de Imglingo nunca se suben, almacenan ni inspeccionan en servidores de Imglingo. Todo el procesamiento ocurre localmente en tu navegador.',
        },
      },
      {
        heading: '2. Archivos y Contenido que Procesas',
        paragraphs: [
          'Cuando utilizas nuestras herramientas de OCR, Traductor de Imágenes, Imagen a PDF, Generador o Escáner QR, Inversión de Imagen o Citas, tus archivos son leídos directamente por tu navegador mediante APIs web estándar (FileReader, Canvas, WebAssembly).',
          'No recibimos, registramos, conservamos ni tenemos acceso a ninguna imagen, documento escaneado, contraseña Wi-Fi codificada en un QR ni texto extraído.',
        ],
      },
      {
        heading: '3. Almacenamiento Local del Navegador (localStorage)',
        paragraphs: [
          'Para mayor comodidad, Imglingo incluye un panel opcional de Historial Reciente que guarda fragmentos recientes de OCR o resúmenes de QR generados en el localStorage de tu navegador. Estos datos residen exclusivamente en tu propio dispositivo.',
          'Puedes borrar tu historial local en cualquier momento mediante el botón "Limpiar Historial" dentro del panel de Historial o borrando los datos del sitio en tu navegador.',
        ],
      },
      {
        heading: '4. Datos Técnicos Recopilados Automáticamente',
        paragraphs: [
          'Como la mayoría de los sitios web estándar, nuestra infraestructura de alojamiento y CDN puede registrar automáticamente metadatos técnicos básicos no identificativos en registros de acceso, tales como:',
        ],
        bullets: [
          'Dirección IP (utilizada transitoriamente para seguridad, limitación de tasa y protección contra ataques DDoS)',
          'Tipo de navegador, sistema operativo y categoría de pantalla del dispositivo',
          'URL de referencia, ruta de página solicitada y fecha/hora de acceso',
          'Cabecera de idioma preferido para el enrutamiento',
        ],
      },
      {
        heading: '5. Cookies y Publicidad de Terceros (Google AdSense)',
        paragraphs: [
          'Imglingo puede mostrar anuncios servidos por Google AdSense y redes publicitarias certificadas para mantener nuestras herramientas 100% gratuitas. Los proveedores externos, incluido Google, utilizan cookies (como la cookie DART de DoubleClick) para mostrar anuncios basados en visitas anteriores del usuario a este sitio u otros sitios en Internet.',
          'El uso de cookies publicitarias por parte de Google le permite a él y a sus socios mostrar anuncios relevantes. Puedes desactivar la publicidad personalizada en cualquier momento visitando la Configuración de Anuncios de Google (https://adssettings.google.com) o en www.aboutads.info/choices.',
          'Para más detalles sobre el uso de cookies en Imglingo, consulta nuestra Política de Cookies.',
        ],
      },
      {
        heading: '6. Tus Derechos de Privacidad (RGPD y CCPA/CPRA)',
        paragraphs: [
          'Según tu jurisdicción —incluidos residentes del Espacio Económico Europeo (EEE), Reino Unido y California— tienes derecho a acceder, corregir, eliminar o restringir el tratamiento de datos personales, así como a oponerte a la publicidad personalizada.',
          'Debido a que Imglingo no mantiene cuentas de usuario ni almacena archivos subidos, prácticamente no poseemos datos personales sobre los visitantes. Si nos escribes por correo electrónico, usaremos tu dirección únicamente para responder a tu consulta y la eliminaremos si lo solicitas.',
        ],
      },
      {
        heading: '7. Privacidad de Menores',
        paragraphs: [
          'Imglingo es un sitio web de utilidades para el público general y no está dirigido a menores de 13 años (o 16 años en jurisdicciones del EEE aplicables). No recopilamos conscientemente información personal de menores.',
        ],
      },
      {
        heading: '8. Cambios y Contacto',
        paragraphs: [
          'Podemos actualizar esta Política de Privacidad periódicamente para reflejar mejoras o requisitos legales. Cualquier actualización se publicará en esta página con una nueva fecha de "Última actualización". Para consultas de privacidad, escríbenos a privacy@imglingo.com.',
        ],
      },
    ],
  },

  terms: {
    sections: [
      {
        heading: '1. Aceptación de los Términos',
        paragraphs: [
          'Al acceder o utilizar Imglingo (https://imglingo.com), aceptas quedar vinculado por estos Términos de Servicio y nuestra Política de Privacidad. Si no estás de acuerdo con alguna parte de estos términos, por favor deja de utilizar el sitio web.',
        ],
      },
      {
        heading: '2. Descripción del Servicio y Licencia Gratuita',
        paragraphs: [
          'Imglingo ofrece utilidades visuales y documentales gratuitas basadas en el navegador, incluyendo extracción OCR, traducción de imágenes, generación y escaneo de códigos QR, conversión de imagen a PDF, inversión de imagen y creación de citas.',
          'Te otorgamos una licencia no exclusiva, revocable y mundial para utilizar estas herramientas con fines personales, educativos o comerciales de forma gratuita, sujeta al cumplimiento de estos Términos.',
        ],
      },
      {
        heading: '3. Propiedad de Tu Contenido y Resultados',
        paragraphs: [
          'Dado que todo el procesamiento ocurre localmente en tu dispositivo, Imglingo no reclama ninguna propiedad ni derecho sobre las imágenes, PDFs, textos extraídos, traducciones o códigos QR que proceses o exportes.',
          'Conservas el 100% de la propiedad y la total responsabilidad sobre el contenido que procesas y los archivos que generas.',
        ],
      },
      {
        heading: '4. Uso Aceptable',
        paragraphs: [
          'Al utilizar Imglingo, aceptas no:',
        ],
        bullets: [
          'Utilizar el sitio o sus herramientas con fines ilícitos, fraudulentos o maliciosos, incluida la creación de códigos QR engañosos o de phishing.',
          'Intentar interrumpir, raspar masivamente (scraping), realizar ingeniería inversa sobre la infraestructura o sobrecargar nuestros servidores estáticos o CDN.',
          'Eludir controles de seguridad, límites de tasa o mecanismos de integridad publicitaria.',
          'Procesar material protegido por derechos de autor infringiendo las leyes de propiedad intelectual aplicables.',
        ],
      },
      {
        heading: '5. Bibliotecas de Terceros y Enlaces Externos',
        paragraphs: [
          'Imglingo integra bibliotecas de código abierto (como Tesseract.js, OpenCV, pdf-lib, jsQR y qrcode) y puede mostrar anuncios de terceros o enlaces a sitios externos. No somos responsables del contenido, disponibilidad o prácticas de privacidad de dichos sitios externos.',
        ],
      },
      {
        heading: '6. Exclusión de Garantías y Limitación de Responsabilidad',
        paragraphs: [
          'Imglingo se proporciona "TAL CUAL" y "SEGÚN DISPONIBILIDAD", sin garantías de ningún tipo, expresas o implícitas. Aunque nos esforzamos por ofrecer alta precisión, no garantizamos disponibilidad ininterrumpida ni resultados libres de errores en OCR, traducción o conversión.',
          'En la máxima medida permitida por la ley, Imglingo y sus responsables no serán responsables por daños indirectos, incidentales, especiales, consecuentes o pérdida de datos derivados del uso del sitio.',
        ],
      },
      {
        heading: '7. Modificaciones del Servicio y los Términos',
        paragraphs: [
          'Nos reservamos el derecho de modificar, suspender o actualizar cualquier herramienta o estos Términos de Servicio en cualquier momento sin previo aviso. El uso continuado de Imglingo tras la publicación de cambios implica la aceptación de los términos revisados.',
        ],
      },
    ],
  },

  disclaimer: {
    sections: [
      {
        heading: '1. Aviso General de Información',
        paragraphs: [
          'Las herramientas, guías e información proporcionadas en Imglingo (https://imglingo.com) se ofrecen únicamente con fines de productividad general, educativos y de utilidad. Aunque trabajamos para mantener cada herramienta rápida y fiable, Imglingo no ofrece garantías sobre su exactitud absoluta o idoneidad para flujos críticos.',
        ],
      },
      {
        heading: '2. Precisión del OCR y la Traducción',
        paragraphs: [
          'Nuestras utilidades de Imagen a Texto (OCR), Manuscrito a Texto y Traductor de Imágenes utilizan reconocimiento óptico de caracteres local (Tesseract v5) y algoritmos deterministas de procesamiento de imagen. La calidad del resultado depende en gran medida de la resolución original, iluminación, inclinación, tipografía y contraste.',
          'Revisa y verifica siempre los textos extraídos, tablas, archivos CSV, DOCX y traducciones antes de utilizarlos en documentos legales, médicos, financieros, académicos u oficiales.',
        ],
      },
      {
        heading: '3. Pruebas y Verificación de Códigos QR Antes de Imprimir',
        paragraphs: [
          'Nuestro Generador de Códigos QR crea códigos estáticos localmente en tu navegador. Antes de imprimir códigos QR en productos físicos, empaques, señalización o material publicitario, eres el único responsable de escanear y verificar el archivo PNG o SVG generado en varios dispositivos y condiciones de luz, especialmente si utilizas colores personalizados o logotipos centrales.',
        ],
      },
      {
        heading: '4. Sin Asesoramiento Profesional',
        paragraphs: [
          'Nada en Imglingo constituye asesoramiento legal, financiero, médico ni técnico profesional. Cualquier confianza que deposites en los resultados obtenidos mediante estas herramientas es bajo tu propio riesgo.',
        ],
      },
      {
        heading: '5. Enlaces Externos y Publicidad',
        paragraphs: [
          'Imglingo puede incluir enlaces a recursos externos o mostrar anuncios de terceros (incluido Google AdSense). La inclusión de un anuncio o enlace externo no implica respaldo ni recomendación por parte de Imglingo.',
        ],
      },
    ],
  },

  cookies: {
    sections: [
      {
        heading: '1. ¿Qué Son las Cookies y el Almacenamiento Local?',
        paragraphs: [
          'Las cookies son pequeños archivos de texto que tu navegador almacena cuando visitas sitios web. Las aplicaciones web modernas también utilizan localStorage, un almacén clave-valor en el cliente que guarda preferencias o historial en tu propio dispositivo sin enviar datos al servidor en cada solicitud.',
        ],
      },
      {
        heading: '2. Cómo Utiliza Imglingo el Almacenamiento Local',
        paragraphs: [
          'Imglingo no instala cookies invasivas de rastreo propio. Utilizamos localStorage exclusivamente para funciones opcionales de comodidad controladas por el usuario:',
        ],
        bullets: [
          'Panel de Historial Reciente: Guarda fragmentos recientes de OCR o resúmenes de QR generados localmente en tu navegador para que puedas volver a copiarlos.',
          'Preferencias de Interfaz: Recuerda selecciones básicas de la interfaz dentro de tu sesión activa.',
        ],
      },
      {
        heading: '3. Cookies de Terceros y Publicidad (Google AdSense)',
        paragraphs: [
          'Para mantener gratuitas todas las utilidades de Imglingo sin muros de pago, podemos colaborar con Google AdSense y otros proveedores publicitarios. Estos socios pueden colocar y leer cookies en tu navegador o usar balizas web para recopilar información no personal destinada a la entrega de anuncios, limitación de frecuencia, prevención de fraude y personalización.',
        ],
        bullets: [
          'Cookies Esenciales / de Seguridad: Utilizadas por proveedores de CDN y alojamiento para proteger contra abuso automatizado y garantizar la entrega rápida.',
          'Cookies Publicitarias (Google): Utilizadas por Google para mostrar anuncios según tus visitas previas a Imglingo u otros sitios web.',
        ],
      },
      {
        heading: '4. Cómo Gestionar o Desactivar las Cookies',
        paragraphs: [
          'Tienes control total sobre las cookies y el almacenamiento local en tu navegador:',
        ],
        bullets: [
          'Configuración del Navegador: Puedes bloquear, restringir o eliminar cookies y datos del sitio en cualquier momento desde Chrome, Firefox, Safari o Edge.',
          'Desactivar Anuncios Personalizados de Google: Visita https://adssettings.google.com para gestionar o desactivar la personalización de anuncios.',
          'Herramientas de Exclusión de la Industria: Visita https://www.aboutads.info/choices o https://www.youronlinechoices.eu para gestionar preferencias de publicidad basada en intereses.',
        ],
      },
    ],
  },

  contact: {
    introSections: [
      {
        heading: '¿En Qué Podemos Ayudarte?',
        paragraphs: [
          'Leemos todos los mensajes de los usuarios de Imglingo. Ya sea que hayas encontrado un detalle en el formato OCR, quieras sugerir una nueva utilidad local, necesites ayuda con la compatibilidad de tu navegador o tengas una consulta legal o publicitaria, contáctanos por los canales siguientes.',
          'Normalmente respondemos a todas las consultas en un plazo de 24 a 48 horas hábiles.',
        ],
      },
    ],
    channels: [
      {
        label: 'Soporte General y Reporte de Errores',
        email: 'support@imglingo.com',
        description: 'Problemas con herramientas, sugerencias de funciones, compatibilidad de navegadores y comentarios.',
      },
      {
        label: 'Privacidad, Legal y Cumplimiento',
        email: 'privacy@imglingo.com',
        description: 'Solicitudes RGPD/CCPA, avisos DMCA, consultas de AdSense/publicidad y correspondencia legal.',
      },
    ],
    form: {
      heading: 'Enviar un Mensaje',
      subtitle: 'Completa el formulario para redactar un correo en tu aplicación de correo o copiar tu mensaje formateado.',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Alex Rivera',
      emailLabel: 'Correo Electrónico',
      emailPlaceholder: 'tu@ejemplo.com',
      topicLabel: 'Asunto',
      topics: [
        { value: 'bug', label: 'Reporte de Error / Problema con Herramienta' },
        { value: 'feature', label: 'Sugerencia de Función' },
        { value: 'privacy', label: 'Consulta de Privacidad o Legal' },
        { value: 'ads', label: 'Publicidad / Alianzas' },
        { value: 'other', label: 'Pregunta General' },
      ],
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Describe tu consulta, navegador/sistema operativo o comentario...',
      submitLabel: 'Abrir en App de Correo',
      copyFallbackLabel: 'Copiar Mensaje',
      requiredNote: 'Los campos obligatorios están marcados con *',
      errors: {
        nameRequired: 'Por favor ingresa tu nombre.',
        emailInvalid: 'Por favor ingresa un correo electrónico válido.',
        messageTooShort: 'Por favor escribe un mensaje de al menos 10 caracteres.',
      },
      successTitle: '¡Listo para enviar!',
      successBody:
        'Tu cliente de correo debería abrirse con el mensaje dirigido a support@imglingo.com. Si no se abrió automáticamente, usa "Copiar Mensaje" y escríbenos directamente.',
      copiedFeedback: '¡Copiado al portapapeles!',
    },
    faqHeading: 'Respuestas Rápidas Antes de Escribir',
    faqs: [
      {
        question: '¿Las imágenes o documentos que cargo se guardan en sus servidores?',
        answer:
          'No. Todas las herramientas de Imglingo funcionan 100% localmente en tu navegador usando WebAssembly y HTML5 Canvas. No podemos recuperar ni ver ningún archivo que proceses porque nunca sale de tu dispositivo.',
      },
      {
        question: '¿Por qué el Escáner de Códigos QR pide permiso de cámara?',
        answer:
          'El escaneo en vivo requiere acceso a la cámara del navegador (`getUserMedia`). Los fotogramas se analizan localmente en memoria mediante jsQR y nunca se graban ni transmiten. También puedes subir o pegar una imagen sin dar acceso a la cámara.',
      },
      {
        question: '¿Cómo elimino mi Historial Reciente?',
        answer:
          'Haz clic en el botón de Historial y selecciona "Limpiar Historial". Esto borra de inmediato las entradas guardadas en el localStorage de tu navegador.',
      },
      {
        question: '¿Puedo usar las herramientas y los códigos QR comercialmente?',
        answer:
          'Sí. Todas las herramientas son gratuitas para uso personal y comercial, y los códigos QR estáticos generados en Imglingo nunca caducan ni tienen tarifas de redirección.',
      },
    ],
  },
};
