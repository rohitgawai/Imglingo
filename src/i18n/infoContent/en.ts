import type { LocaleInfoContent } from './types';

export const EN_INFO_CONTENT: LocaleInfoContent = {
  lastUpdatedLabel: 'Last updated',
  homeBreadcrumb: 'Home',
  relatedPagesTitle: 'More Information & Legal Pages',

  about: {
    sections: [
      {
        heading: 'Our Mission: Fast, Private, Zero-Server Document Tools',
        paragraphs: [
          'Imglingo was created to solve a widespread frustration with modern online utilities: simple tasks like extracting text from a screenshot, generating a static QR code, or merging images into a PDF should not require uploading private files to remote servers, creating an account, or hitting surprise paywalls.',
          'Every tool on Imglingo runs directly inside your web browser using deterministic, open-source WebAssembly (WASM) and JavaScript libraries. When you drop an invoice, receipt, handwritten note, or photograph into any Imglingo utility, the pixels stay strictly in your device’s memory and are never transmitted to an external backend.',
        ],
        callout: {
          title: '100% Client-Side Architecture',
          body: 'Because computation happens on your CPU inside the browser sandbox, Imglingo operates with zero file-processing servers, zero upload queues, and zero risk of server-side file leaks.',
        },
      },
      {
        heading: 'Why 100% Non-AI Deterministic Processing Matters',
        paragraphs: [
          'Many modern web tools route even basic image tasks through expensive generative AI APIs, introducing unpredictable hallucinations, slow queue times, and usage caps that force subscriptions. Imglingo takes a different engineering approach by relying on proven, deterministic computer-vision and document engines.',
        ],
        bullets: [
          'Tesseract v5 & OpenCV Pre-Processing: Powers our Image to Text (OCR), Handwriting to Text, and Image Translator tools with contrast normalization, adaptive thresholding, and structured table parsing into Plain Text, Markdown, HTML, CSV, and DOCX.',
          'Telea Inpainting & Layer Editing: Our Image Translator reconstructs clean backgrounds behind detected text before rendering editable translated text layers.',
          'Static Vector & Raster QR Engines: Powered by qrcode and jsQR, our QR Code Generator creates permanent, non-expiring static QR codes (URL, Wi-Fi, vCard, Text, Email, SMS) with zero redirect tracking.',
          'Client-Side PDF & Canvas Pipelines: Powered by pdf-lib and HTML5 Canvas for lossless Image to PDF assembly, photographic negative inversion, high-contrast binarization, and typography quote cards.',
        ],
      },
      {
        heading: 'Our 8 Core Utilities',
        paragraphs: [
          'Imglingo brings together eight focused tools designed for students, developers, researchers, designers, and office professionals across English, Spanish, Portuguese, and Korean interfaces:',
        ],
        bullets: [
          'Image to Text (OCR) — Extract clean text and structured tables from screenshots, scans, and documents in 100+ languages.',
          'Image Translator — Detect text inside images, cleanly inpaint the background, and edit translated overlays.',
          'QR Code Generator — Build lifetime static QR codes with custom colors, center logos, frames, and vector SVG or HD PNG exports.',
          'QR Code Scanner — Decode QR codes instantaneously from uploaded images, clipboard paste, or live webcam.',
          'Invert Image & Binarize — Convert photographic negatives or apply Otsu thresholding to prepare scans for OCR.',
          'Image to PDF — Combine multiple images into clean, print-ready PDF documents with custom page sizes and margins.',
          'Handwriting to Text — Pre-process handwritten notes and whiteboard captures with dedicated filters for cleaner OCR.',
          'Text to Image Quote — Design crisp, shareable typography quote graphics with curated palettes and aspect ratios.',
        ],
      },
      {
        heading: 'Sustainable & Free Forever',
        paragraphs: [
          'By eliminating server-side GPU and storage costs, Imglingo can remain completely free for everyday users without locking essential export formats like CSV, Markdown, DOCX, or SVG behind paywalls. Site operations, domain hosting, and ongoing maintenance are supported through non-intrusive advertising and community feedback.',
          'If you have suggestions for new client-side tools or improvements, we welcome your feedback through our Contact Us page.',
        ],
      },
    ],
  },

  privacy: {
    sections: [
      {
        heading: '1. Overview & Core Privacy Commitment',
        paragraphs: [
          'At Imglingo (accessible at https://imglingo.com), protecting your privacy is the foundation of our software architecture. Unlike traditional cloud converters, Imglingo is engineered as a client-side web application.',
          'This Privacy Policy explains what information is (and is not) collected when you visit Imglingo, how your browser’s local storage is used, and how third-party services such as Google AdSense and web analytics operate on our website.',
        ],
        callout: {
          title: 'Zero File Uploads',
          body: 'Images, PDFs, QR payloads, and documents processed with Imglingo tools are never uploaded to, stored on, or inspected by Imglingo servers. All processing occurs locally in your browser.',
        },
      },
      {
        heading: '2. Files & Document Content You Process',
        paragraphs: [
          'When you use our OCR, Image Translator, Image to PDF, QR Generator, QR Scanner, Invert Image, or Text to Image Quote tools, your files are read directly by your browser using standard Web APIs (FileReader, Canvas, WebAssembly).',
          'We do not receive, log, retain, or have access to any images, scanned documents, Wi-Fi passwords encoded in QR codes, or extracted text you create or view.',
        ],
      },
      {
        heading: '3. Local Browser Storage (localStorage)',
        paragraphs: [
          'To improve convenience, Imglingo includes an optional Recent History drawer that stores recent OCR snippets or generated QR summaries in your browser’s localStorage. This data resides exclusively on your own device.',
          'You can clear your local history at any time using the "Clear History" button inside the History drawer or by clearing your browser’s site data.',
        ],
      },
      {
        heading: '4. Automatically Collected Technical Data',
        paragraphs: [
          'Like most standard websites, our hosting and CDN infrastructure may automatically record basic non-identifying request metadata in server access logs, such as:',
        ],
        bullets: [
          'IP address (used transiently for security, rate limiting, and DDoS protection)',
          'Browser type, operating system, and device viewport category',
          'Referring URL, requested page path, and date/time stamp',
          'Preferred language header used for routing',
        ],
      },
      {
        heading: '5. Cookies & Third-Party Advertising (Google AdSense)',
        paragraphs: [
          'Imglingo may display advertisements served by Google AdSense and certified third-party ad networks to keep our tools 100% free. Third-party vendors, including Google, use cookies (such as the DoubleClick DART cookie) to serve ads based on a user’s prior visits to this website or other websites on the Internet.',
          'Google’s use of advertising cookies enables it and its partners to serve relevant ads to you. You may opt out of personalized advertising at any time by visiting Google Ads Settings (https://adssettings.google.com) or by visiting www.aboutads.info/choices.',
          'For more details on how cookies work on Imglingo, please review our Cookie Policy.',
        ],
      },
      {
        heading: '6. Your Privacy Rights (GDPR & CCPA/CPRA)',
        paragraphs: [
          'Depending on your jurisdiction—including residents of the European Economic Area (EEA), the United Kingdom, and California—you have rights regarding personal data, including the right to access, correct, delete, or restrict processing of personal information, and the right to opt out of personalized advertising.',
          'Because Imglingo does not maintain user accounts or store uploaded files, we hold minimal to no personal data about visitors. If you contact us by email, we use your email address solely to respond to your inquiry and will delete correspondence upon request.',
        ],
      },
      {
        heading: '7. Children’s Privacy',
        paragraphs: [
          'Imglingo is a general-audience utility website and is not directed to children under the age of 13 (or 16 in applicable EEA jurisdictions). We do not knowingly collect personal information from children.',
        ],
      },
      {
        heading: '8. Changes & Contact Information',
        paragraphs: [
          'We may update this Privacy Policy periodically to reflect improvements or legal requirements. Any updates will be posted on this page with a revised "Last updated" date. For privacy questions, contact us at privacy@imglingo.com.',
        ],
      },
    ],
  },

  terms: {
    sections: [
      {
        heading: '1. Acceptance of Terms',
        paragraphs: [
          'By accessing or using Imglingo (https://imglingo.com), you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree with any part of these terms, please discontinue use of the website.',
        ],
      },
      {
        heading: '2. Description of Service & Free License',
        paragraphs: [
          'Imglingo provides free, browser-based visual and document utilities—including OCR text extraction, image translation, QR code generation and scanning, image-to-PDF conversion, image inversion, and quote generation.',
          'We grant you a non-exclusive, revocable, worldwide license to use these tools for personal, educational, or commercial purposes free of charge, subject to compliance with these Terms.',
        ],
      },
      {
        heading: '3. Ownership of Your Content & Outputs',
        paragraphs: [
          'Because all file processing occurs locally on your device, Imglingo claims zero ownership or rights over any images, PDFs, text extractions, translations, or QR codes you process or export.',
          'You retain 100% ownership and full responsibility for the content you process and the outputs you generate.',
        ],
      },
      {
        heading: '4. Acceptable Use',
        paragraphs: [
          'When using Imglingo, you agree not to:',
        ],
        bullets: [
          'Use the site or its tools for any unlawful, fraudulent, or malicious purpose, including generating deceptive phishing QR codes.',
          'Attempt to disrupt, scrape excessively, reverse-engineer, or overload our static hosting infrastructure or CDN.',
          'Bypass security headers, automated rate limits, or advertising integrity mechanisms.',
          'Process copyrighted material in violation of applicable intellectual property laws.',
        ],
      },
      {
        heading: '5. Third-Party Libraries & External Links',
        paragraphs: [
          'Imglingo integrates open-source libraries (such as Tesseract.js, OpenCV, pdf-lib, jsQR, and qrcode) and may display third-party advertisements or links to external websites. We are not responsible for the content, availability, or privacy practices of external third-party sites.',
        ],
      },
      {
        heading: '6. Disclaimer of Warranties & Limitation of Liability',
        paragraphs: [
          'Imglingo is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind, whether express or implied. While we strive for high accuracy, we do not guarantee uninterrupted availability or error-free OCR, translation, or file conversion.',
          'To the fullest extent permitted by law, Imglingo and its maintainers shall not be liable for any indirect, incidental, special, consequential, or data-loss damages arising from your use of the website or reliance on generated outputs.',
        ],
      },
      {
        heading: '7. Modifications to Service & Terms',
        paragraphs: [
          'We reserve the right to modify, suspend, or update any tool or these Terms of Service at any time without prior notice. Continued use of Imglingo after changes are posted constitutes acceptance of the revised Terms.',
        ],
      },
    ],
  },

  disclaimer: {
    sections: [
      {
        heading: '1. General Information Disclaimer',
        paragraphs: [
          'The tools, guides, and information provided on Imglingo (https://imglingo.com) are offered for general productivity, educational, and utility purposes only. While we work hard to keep every utility fast and reliable, Imglingo makes no representations or warranties of any kind regarding absolute accuracy, completeness, or suitability for mission-critical workflows.',
        ],
      },
      {
        heading: '2. OCR & Translation Accuracy',
        paragraphs: [
          'Our Image to Text (OCR), Handwriting to Text, and Image Translator utilities rely on deterministic client-side optical character recognition (Tesseract v5) and image-processing algorithms. Output quality depends heavily on source image resolution, lighting, skew, font legibility, and background contrast.',
          'Always review and proofread extracted text, tables, CSV exports, DOCX files, and translations before using them in legal, medical, financial, academic, or official records.',
        ],
      },
      {
        heading: '3. QR Code Testing & Print Verification',
        paragraphs: [
          'Our QR Code Generator creates static QR codes locally in your browser. Before printing QR codes on physical merchandise, packaging, signage, or marketing materials, you are solely responsible for scanning and verifying the generated PNG or SVG file across multiple devices and lighting conditions—especially when using custom colors or center logos.',
        ],
      },
      {
        heading: '4. No Professional Advice',
        paragraphs: [
          'Nothing on Imglingo constitutes legal, financial, medical, or professional technical advice. Any reliance you place on tool outputs or documentation on this website is strictly at your own risk.',
        ],
      },
      {
        heading: '5. External Links & Advertising',
        paragraphs: [
          'Imglingo may contain links to external resources or display third-party advertisements (including Google AdSense). Inclusion of an advertisement or external link does not imply endorsement by Imglingo.',
        ],
      },
    ],
  },

  cookies: {
    sections: [
      {
        heading: '1. What Are Cookies & Local Storage?',
        paragraphs: [
          'Cookies are small text files stored by your web browser when you visit websites. Modern web applications also use browser localStorage—a client-side key-value store that keeps preferences or history on your own device without sending data back to a server on every request.',
        ],
      },
      {
        heading: '2. How Imglingo Uses Local Storage',
        paragraphs: [
          'Imglingo itself does not set invasive tracking cookies. Instead, we use browser localStorage strictly for optional, user-controlled convenience features:',
        ],
        bullets: [
          'Recent History Drawer: Saves recent OCR text snippets or generated QR summaries locally in your browser so you can copy them again without re-processing.',
          'Interface Preferences: Remembers basic UI selections within your active browser session.',
        ],
      },
      {
        heading: '3. Third-Party & Advertising Cookies (Google AdSense)',
        paragraphs: [
          'To keep all Imglingo utilities free without paywalls, we may partner with Google AdSense and other advertising providers. These third-party partners may place and read cookies on your browser or use web beacons to collect non-personally-identifiable information for ad delivery, frequency capping, fraud prevention, and ad personalization.',
        ],
        bullets: [
          'Essential / Security Cookies: Used by CDN and hosting providers to protect against automated abuse and ensure fast page delivery.',
          'Advertising Cookies (Google): Used by Google to serve ads based on your prior visits to Imglingo or other sites across the web.',
        ],
      },
      {
        heading: '4. Managing or Disabling Cookies',
        paragraphs: [
          'You have full control over cookies and local storage in your browser:',
        ],
        bullets: [
          'Browser Settings: You can block, restrict, or delete cookies and site data at any time through Chrome, Firefox, Safari, or Edge privacy settings.',
          'Google Ad Personalization Opt-Out: Visit https://adssettings.google.com to manage or turn off personalized ads from Google.',
          'Industry Opt-Out Tools: Visit https://www.aboutads.info/choices or https://www.youronlinechoices.eu to opt out of interest-based advertising from participating networks.',
        ],
      },
    ],
  },

  contact: {
    introSections: [
      {
        heading: 'How Can We Help?',
        paragraphs: [
          'We read every message from Imglingo users. Whether you encountered an OCR formatting quirk, want to request a new client-side utility, need help with a browser compatibility issue, or have a privacy or advertising inquiry, reach out using the channels below.',
          'We typically respond to all inquiries within 24 to 48 business hours.',
        ],
      },
    ],
    channels: [
      {
        label: 'General Support & Bug Reports',
        email: 'support@imglingo.com',
        description: 'Tool issues, feature requests, browser compatibility questions, and general feedback.',
      },
      {
        label: 'Privacy, Legal & Compliance',
        email: 'privacy@imglingo.com',
        description: 'GDPR/CCPA requests, DMCA notices, AdSense/advertising inquiries, and legal correspondence.',
      },
    ],
    form: {
      heading: 'Send a Message',
      subtitle: 'Fill out the form below to compose an email directly in your mail client or copy your formatted message.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Alex Rivera',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'Topic',
      topics: [
        { value: 'bug', label: 'Bug Report / Tool Issue' },
        { value: 'feature', label: 'Feature Suggestion' },
        { value: 'privacy', label: 'Privacy or Legal Inquiry' },
        { value: 'ads', label: 'Advertising / Partnership' },
        { value: 'other', label: 'General Question' },
      ],
      messageLabel: 'Message',
      messagePlaceholder: 'Describe your question, browser/OS details, or feedback...',
      submitLabel: 'Open in Email App',
      copyFallbackLabel: 'Copy Message',
      requiredNote: 'Required fields are marked with *',
      errors: {
        nameRequired: 'Please enter your name.',
        emailInvalid: 'Please enter a valid email address.',
        messageTooShort: 'Please enter a message of at least 10 characters.',
      },
      successTitle: 'Ready to send!',
      successBody:
        'Your email client should open with your message pre-filled to support@imglingo.com. If it did not open automatically, use "Copy Message" below and email us directly.',
      copiedFeedback: 'Copied to clipboard!',
    },
    faqHeading: 'Quick Answers Before You Write',
    faqs: [
      {
        question: 'Are my uploaded images or documents stored on your servers?',
        answer:
          'No. Every Imglingo tool runs 100% locally in your browser using WebAssembly and HTML5 Canvas. We cannot recover or view any file you processed because it never leaves your device.',
      },
      {
        question: 'Why does the QR Code Scanner ask for camera permission?',
        answer:
          'Live webcam scanning requires browser camera access (`getUserMedia`). Video frames are analyzed locally in memory by jsQR and are never recorded or transmitted. You can also upload or paste an image without granting camera access.',
      },
      {
        question: 'How do I delete my Recent History?',
        answer:
          'Click the History icon or open the History drawer and select "Clear History". This immediately wipes the localStorage entries from your browser.',
      },
      {
        question: 'Can I use Imglingo tools and generated QR codes commercially?',
        answer:
          'Yes. All tools are free for personal and commercial use, and static QR codes generated on Imglingo never expire and carry no redirect fees.',
      },
    ],
  },
};
