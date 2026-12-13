import { SupportedLang } from '../config/site';

export interface LegalNavLabels {
  backToSimulator: string;
  about: string;
  privacy: string;
  cookies: string;
  legal: string;
  contact: string;
  cookieSettings: string;
}

export interface CookieBannerCopy {
  title: string;
  description: string;
  acceptAll: string;
  rejectNonEssential: string;
  customize: string;
  savePreferences: string;
  essentialLabel: string;
  essentialDesc: string;
  adsLabel: string;
  adsDesc: string;
  policyLinkLabel: string;
  tcfNote: string;
}

export interface LegalContentCopy {
  nav: LegalNavLabels;
  banner: CookieBannerCopy;
  lastUpdated: string;
  aboutPage: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    methodologyTitle: string;
    methodologyPoints: string[];
  };
  privacyPage: {
    title: string;
    subtitle: string;
    sections: { heading: string; body: string }[];
    adsenseHeading: string;
    adsenseParagraphs: string[];
    adsSettingsLabel: string;
    aboutAdsLabel: string;
  };
  cookiesPage: {
    title: string;
    subtitle: string;
    intro: string;
    tableHeaders: [string, string, string, string];
    rows: [string, string, string, string][];
    manageBtn: string;
  };
  legalPage: {
    title: string;
    subtitle: string;
    identityTitle: string;
    identityRows: [string, string][];
    sections: { heading: string; body: string }[];
  };
  contactPage: {
    title: string;
    subtitle: string;
    reasonsTitle: string;
    reasons: string[];
    directEmailLabel: string;
    formTitle: string;
    topicLabel: string;
    topics: string[];
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    submitBtn: string;
    sentNotice: string;
  };
}

const EN_LEGAL: LegalContentCopy = {
  nav: {
    backToSimulator: 'Back to Simulator',
    about: 'About Us',
    privacy: 'Privacy Policy',
    cookies: 'Cookie Policy',
    legal: 'Legal Notice',
    contact: 'Contact',
    cookieSettings: 'Cookie Settings',
  },
  banner: {
    title: 'Privacy & Cookie Preferences (GDPR / TCF v2.2)',
    description:
      'RoofSolarCue runs calculations locally in your browser. We use essential local storage for your saved solar scenarios and, with your consent, Google AdSense cookies (including DoubleClick) to serve and measure ads.',
    acceptAll: 'Accept All',
    rejectNonEssential: 'Reject Non-Essential',
    customize: 'Customize',
    savePreferences: 'Save Preferences',
    essentialLabel: 'Strictly Necessary Storage (Always Active)',
    essentialDesc:
      'Stores your language selection, consent status, and local solar scenarios inside browser localStorage. No personal data is sent to any server.',
    adsLabel: 'Advertising & Measurement (Google AdSense / IAB TCF v2.2)',
    adsDesc:
      'Allows Google and its partners to use cookies such as DoubleClick to serve personalized or non-personalized ads and measure performance.',
    policyLinkLabel: 'Read Cookie Policy',
    tcfNote:
      'Compatible with EU/EEA GDPR transparency principles and IAB TCF v2.2 vendor consent controls.',
  },
  lastUpdated: 'Last updated: December 2026',
  aboutPage: {
    title: 'About RoofSolarCue & Bastelar',
    subtitle: 'Independent engineering tools for transparent residential solar and battery planning.',
    paragraphs: [
      'RoofSolarCue is part of the bastelar.com suite of practical technical calculators, built to help homeowners, renters, and installers evaluate residential photovoltaic self-consumption, battery storage, and long-term payback periods without inflated sales promises.',
      'Unlike lead-generation forms that hide formulas behind quote requests, RoofSolarCue runs 100% deterministically in your browser. Developed by Bastelar Digital in Madrid, Spain, our tools combine real-world electrical engineering baselines with clean, verifiable assumptions so you can compare South vs. East/West roof pitches, partial shading losses, and surplus compensation rates side by side.',
      'Every formula, seasonal curve, and equipment specification is reviewed against standard residential N-Type PV array sizing, LiFePO4 battery depth-of-discharge limits (90% DoD, 90% round-trip efficiency), conservative annual module degradation (0.5%/year), and grid tariff escalation. Content and translations across all 10 languages are maintained and audited directly by our engineering team.',
    ],
    methodologyTitle: 'How We Select & Verify Content',
    methodologyPoints: [
      'Deterministic client-side physics: 12 monthly solar and residential consumption curves rather than flat yearly averages.',
      'Zero hidden bias: With Battery vs. Without Battery baselines are calculated separately so oversized batteries never disguise PV payback.',
      'Full portability: Stateless URL encoding (#c=...) and local JSON backups keep your financial and roof data strictly under your control.',
    ],
  },
  privacyPage: {
    title: 'Privacy Policy',
    subtitle: 'How RoofSolarCue (bastelar.com/g/roofsolarcue/) handles local browser data and advertising partners.',
    sections: [
      {
        heading: '1. Data Controller & Zero-Backend Architecture',
        body: 'The controller of this website is Bastelar Digital (bastelar.com), reachable at contacto@bastelar.com. RoofSolarCue performs all solar yield, battery dispatch, and ROI calculations locally in your browser. We do not operate user accounts, do not store your electricity bills or roof dimensions on remote databases, and do not transmit simulation inputs via APIs.',
      },
      {
        heading: '2. Browser Local Storage & Shareable #c= Links',
        body: 'Saved scenarios, workspace notes, language preferences, and cookie consent choices are stored solely in your device localStorage. When you generate a shareable link or WhatsApp summary, parameters are encoded inside the URL fragment (#c=...) which is processed locally by the recipient browser.',
      },
      {
        heading: '4. Your GDPR & Privacy Rights',
        body: 'Under the EU General Data Protection Regulation (GDPR) and Spanish LOPDGDD, you may exercise rights of access, rectification, erasure, restriction, and objection—or withdraw cookie consent at any time via the Cookie Settings link in the footer—by writing to contacto@bastelar.com.',
      },
    ],
    adsenseHeading: '3. Google AdSense & Third-Party Advertising Cookies',
    adsenseParagraphs: [
      'This website uses Google AdSense to display advertisements. Third-party vendors, including Google, use cookies (such as the DoubleClick cookie) to serve ads based on a user’s prior visits to this website or other websites on the Internet.',
      'Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visit to bastelar.com/g/roofsolarcue/ and/or other sites across the web. In the European Economic Area (EEA) and the UK, ad personalization depends on your explicit consent via our GDPR / TCF v2.2 consent banner.',
      'You may opt out of personalized advertising at any time by visiting Google Ads Settings or the Digital Advertising Alliance opt-out portal:',
    ],
    adsSettingsLabel: 'Manage Google Ads Settings (adssettings.google.com)',
    aboutAdsLabel: 'Opt out via AboutAds (aboutads.info)',
  },
  cookiesPage: {
    title: 'Cookie Policy & Consent Management',
    subtitle: 'Detailed breakdown of local storage keys and third-party advertising cookies (EU/Spain GDPR & IAB TCF v2.2).',
    intro:
      'In compliance with Spanish Law 34/2002 (LSSI-CE), the EU ePrivacy Directive, and the GDPR, this page details every storage mechanism used on bastelar.com/g/roofsolarcue/. You can update or withdraw your consent at any time using the button below.',
    tableHeaders: ['Identifier / Provider', 'Category', 'Purpose', 'Duration'],
    rows: [
      [
        'roofsolarcue_saved_scenarios_v1 (Local)',
        'Strictly Necessary',
        'Saves your solar quotes and scenario comparisons locally on your device.',
        'Persistent until cleared',
      ],
      [
        'roofsolarcue_lang_v1 / consent (Local)',
        'Strictly Necessary',
        'Remembers your selected language and GDPR cookie preferences.',
        'Persistent / 12 months',
      ],
      [
        'Google AdSense / DoubleClick (IDE, __gads, __gpi)',
        'Advertising (Consent)',
        'Used by Google to serve ads, cap frequency, measure ad performance, and personalize ads if consented under TCF v2.2.',
        'Up to 13 months',
      ],
    ],
    manageBtn: 'Open Cookie Preferences',
  },
  legalPage: {
    title: 'Legal Notice (Aviso Legal)',
    subtitle: 'Operator identity, terms of use, intellectual property, and engineering liability limits.',
    identityTitle: 'Website Operator & Responsible Party',
    identityRows: [
      ['Brand & Service', 'RoofSolarCue — Bastelar Digital (bastelar.com)'],
      ['Location', 'Madrid, Spain (European Union)'],
      ['Contact Email', 'contacto@bastelar.com'],
      ['Canonical Domain', 'https://bastelar.com/g/roofsolarcue/'],
      ['Activity', 'Online technical engineering simulators and educational calculators'],
    ],
    sections: [
      {
        heading: '1. Purpose & Informational Scope',
        body: 'RoofSolarCue provides deterministic residential solar self-consumption, battery storage, and ROI estimation models for educational and planning purposes. Output figures do not constitute binding installer quotes, structural engineering sign-off, or regulated financial advice.',
      },
      {
        heading: '2. Intellectual Property',
        body: 'The source code, RoofSolarCueSvg schematics, calculation models, editorial guides, and visual design belong to Bastelar Digital (bastelar.com). Users are free to share generated calculation links (#c=...) and print personal reports for private or quote-comparison use.',
      },
      {
        heading: '3. Limitation of Liability',
        body: 'Actual photovoltaic output depends on local weather variability, roof structure condition, grid export regulations, and certified electrical installation. Always confirm final system sizing with a licensed local solar engineer.',
      },
    ],
  },
  contactPage: {
    title: 'Contact & Support',
    subtitle: 'Direct communication channel with the RoofSolarCue & bastelar.com team.',
    reasonsTitle: 'When should you contact us?',
    reasons: [
      'Technical support or bug reports regarding solar yield, battery sizing, or URL sharing (#c=...).',
      'Suggestions for new grid tariff presets, regional irradiance presets, or additional languages.',
      'Privacy inquiries, GDPR / LOPDGDD rights requests, or advertising compliance questions.',
    ],
    directEmailLabel: 'Send email directly to contacto@bastelar.com',
    formTitle: 'Send a Message',
    topicLabel: 'Topic',
    topics: [
      'Technical Support',
      'Feature or Formula Suggestion',
      'Privacy & GDPR Rights',
      'General Inquiry',
    ],
    nameLabel: 'Your Name',
    emailLabel: 'Your Email',
    messageLabel: 'Message',
    submitBtn: 'Open in Email Client & Prepare Message',
    sentNotice:
      'Your message has been prepared for contacto@bastelar.com. If your mail app did not open automatically, please click the direct mailto link above.',
  },
};

const ES_LEGAL: LegalContentCopy = {
  nav: {
    backToSimulator: 'Volver al Simulador',
    about: 'Sobre nosotros',
    privacy: 'Privacidad',
    cookies: 'Política de Cookies',
    legal: 'Aviso Legal',
    contact: 'Contacto',
    cookieSettings: 'Configurar Cookies',
  },
  banner: {
    title: 'Privacidad y Preferencias de Cookies (RGPD / TCF v2.2)',
    description:
      'RoofSolarCue ejecuta todos los cálculos localmente en tu navegador. Usamos almacenamiento local esencial para guardar tus escenarios y, con tu consentimiento, cookies de Google AdSense (incluida la cookie de DoubleClick) para mostrar y medir anuncios.',
    acceptAll: 'Aceptar todo',
    rejectNonEssential: 'Rechazar no esenciales',
    customize: 'Configurar',
    savePreferences: 'Guardar preferencias',
    essentialLabel: 'Almacenamiento Técnico Esencial (Siempre activo)',
    essentialDesc:
      'Guarda tu idioma, el estado de tu consentimiento y tus escenarios solares en localStorage. No envía datos personales a servidores.',
    adsLabel: 'Publicidad y Medición (Google AdSense / Marco IAB TCF v2.2)',
    adsDesc:
      'Permite a Google y sus socios utilizar cookies como DoubleClick para mostrar anuncios personalizados o no personalizados y medir su rendimiento.',
    policyLinkLabel: 'Ver Política de Cookies',
    tcfNote:
      'Compatible con los requisitos de transparencia del RGPD en España/UE y controles de consentimiento alineados con IAB TCF v2.2.',
  },
  lastUpdated: 'Última actualización: diciembre de 2026',
  aboutPage: {
    title: 'Sobre Nosotros — RoofSolarCue y Bastelar',
    subtitle: 'Herramientas técnicas independientes para planificar autoconsumo solar y baterías con rigor.',
    paragraphs: [
      'Bastelar (bastelar.com) es un proyecto independiente de utilidades prácticas e ingeniería aplicada en la web. RoofSolarCue nace para ayudar a propietarios, familias e instaladores a calcular de forma transparente el autoconsumo fotovoltaico, el aporte real de una batería LiFePO4 y los años de amortización sin cifras comerciales infladas.',
      'A diferencia de captadores de leads que ocultan las fórmulas detrás de formularios de teléfono, RoofSolarCue funciona de manera 100 % determinista en tu navegador. Desarrollado por Bastelar Digital desde Madrid, España, permite ajustar inclinación, orientación Sur o Este/Oeste, sombras parciales, tarifa eléctrica y compensación de excedentes en tiempo real.',
      'Todos los cálculos y textos editoriales se verifican con criterios técnicos reales: perfiles estacionales de 12 meses, profundidad de descarga del 90 % y rendimiento de ciclo del 90 % en baterías LiFePO4, degradación anual del 0,5 % en módulos y separación explícita entre escenario con batería y línea base sin batería. Nuestro equipo revisa y mantiene directamente las guías en los 10 idiomas.',
    ],
    methodologyTitle: 'Cómo seleccionamos y verificamos los contenidos',
    methodologyPoints: [
      'Motor determinista transparente: modelado mensual de radiación y consumo frente a medias anuales engañosas.',
      'Comparativa honesta con y sin batería para conocer el retorno incremental real del almacenamiento.',
      'Privacidad por diseño: enlaces compartibles sin servidor (#c=...) y copias de seguridad locales en JSON.',
    ],
  },
  privacyPage: {
    title: 'Política de Privacidad',
    subtitle: 'Tratamiento de datos locales y cláusula específica sobre publicidad de Google AdSense en bastelar.com/g/roofsolarcue/.',
    sections: [
      {
        heading: '1. Responsable del Tratamiento y Arquitectura Local',
        body: 'El responsable de este sitio web es Bastelar Digital (bastelar.com), con correo electrónico de contacto contacto@bastelar.com y domicilio en Madrid, España. RoofSolarCue ejecuta todos los cálculos solares y financieros íntegramente en el navegador del usuario sin cuentas, sin formularios ocultos y sin bases de datos remotas.',
      },
      {
        heading: '2. Almacenamiento Local y Enlaces Compartibles (#c=...)',
        body: 'Los escenarios guardados, notas, preferencia de idioma y elección de cookies se almacenan únicamente en el localStorage de tu dispositivo. Los enlaces generados para compartir por WhatsApp codifican los parámetros técnicos en el fragmento #c= de la URL sin pasar por servidores propios.',
      },
      {
        heading: '4. Derechos del Usuario (RGPD y LOPDGDD)',
        body: 'Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición y limitación del tratamiento, así como retirar tu consentimiento de cookies en cualquier momento desde el enlace «Configurar Cookies» en el pie de página o escribiendo a contacto@bastelar.com.',
      },
    ],
    adsenseHeading: '3. Cláusula Específica de Google AdSense y Cookies de Terceros',
    adsenseParagraphs: [
      'Este sitio utiliza Google AdSense para mostrar espacios publicitarios. Terceros proveedores, incluido Google, utilizan cookies (como la cookie de DoubleClick) para mostrar anuncios basados en visitas anteriores del usuario a este sitio web o a otros sitios web en Internet.',
      'El uso de cookies publicitarias por parte de Google permite a Google y a sus socios mostrar anuncios basados en las visitas realizadas a bastelar.com/g/roofsolarcue/ y/o a otros sitios de Internet. En el Espacio Económico Europeo y España, la personalización de anuncios depende exclusivamente de tu consentimiento previo en el banner RGPD / TCF v2.2.',
      'Los usuarios pueden inhabilitar la publicidad personalizada en cualquier momento accediendo a Configuración de anuncios de Google o al portal de exclusión AboutAds:',
    ],
    adsSettingsLabel: 'Inhabilitar publicidad personalizada en Google (adssettings.google.com)',
    aboutAdsLabel: 'Opciones de exclusión en AboutAds (aboutads.info)',
  },
  cookiesPage: {
    title: 'Política de Cookies',
    subtitle: 'Detalle de almacenamiento local y cookies publicitarias conforme a la LSSI-CE, RGPD y marco IAB TCF v2.2.',
    intro:
      'En cumplimiento del artículo 22.2 de la Ley 34/2002 (LSSI-CE) y del Reglamento General de Protección de Datos (RGPD), detallamos a continuación las tecnologías de almacenamiento utilizadas en bastelar.com/g/roofsolarcue/. Puedes modificar o revocar tu consentimiento en cualquier momento.',
    tableHeaders: ['Identificador / Proveedor', 'Categoría', 'Finalidad', 'Duración'],
    rows: [
      [
        'roofsolarcue_saved_scenarios_v1 (Local)',
        'Técnica / Necesaria',
        'Guarda tus escenarios solares, notas y comparativas localmente en tu navegador.',
        'Persistente hasta borrado',
      ],
      [
        'roofsolarcue_lang_v1 y consentimiento (Local)',
        'Técnica / Necesaria',
        'Recuerda el idioma elegido y tus preferencias de privacidad y cookies.',
        'Persistente / 12 meses',
      ],
      [
        'Google AdSense / DoubleClick (IDE, __gads, __gpi)',
        'Publicitaria (Con consentimiento)',
        'Permite a Google mostrar anuncios, limitar frecuencia, medir impresiones y personalizar publicidad bajo TCF v2.2.',
        'Hasta 13 meses',
      ],
    ],
    manageBtn: 'Modificar Preferencias de Cookies',
  },
  legalPage: {
    title: 'Aviso Legal e Identidad del Responsable',
    subtitle: 'Información general en cumplimiento de la Ley 34/2002 (LSSI-CE) y condiciones de uso de bastelar.com/g/roofsolarcue/.',
    identityTitle: 'Identidad del Titular y Responsable',
    identityRows: [
      ['Titular / Proyecto', 'Bastelar Digital — RoofSolarCue (bastelar.com)'],
      ['Domicilio / Ciudad', 'Madrid, España (Unión Europea)'],
      ['Correo electrónico de contacto', 'contacto@bastelar.com'],
      ['Dominio canónico', 'https://bastelar.com/g/roofsolarcue/'],
      ['Actividad', 'Desarrollo de simuladores técnicos web y guías informativas de eficiencia energética'],
    ],
    sections: [
      {
        heading: '1. Objeto y Carácter Orientativo',
        body: 'RoofSolarCue ofrece una herramienta gratuita de simulación determinista de autoconsumo fotovoltaico, baterías y retorno de inversión. Las cifras tienen carácter informativo y de planificación y no sustituyen el estudio técnico presencial ni el presupuesto certificado de un instalador habilitado.',
      },
      {
        heading: '2. Propiedad Intelectual',
        body: 'El diseño, código fuente, esquemas gráficos RoofSolarCueSvg y textos editoriales pertenecen a Bastelar Digital (bastelar.com). Se autoriza compartir enlaces de escenarios (#c=...) e imprimir informes personales.',
      },
      {
        heading: '3. Exclusión de Responsabilidad',
        body: 'La generación real depende de condiciones meteorológicas locales, normativa eléctrica vigente y ejecución física de la instalación. Bastelar Digital no asume responsabilidad por decisiones económicas tomadas sin verificación técnica profesional.',
      },
    ],
  },
  contactPage: {
    title: 'Contacto y Soporte',
    subtitle: 'Canal directo con el equipo responsable de RoofSolarCue y bastelar.com.',
    reasonsTitle: '¿Para qué puedes escribirnos?',
    reasons: [
      'Soporte técnico o reporte de incidencias en cálculos, gráficos SVG o enlaces compartidos (#c=...).',
      'Sugerencias de mejoras, nuevos perfiles tarifarios o correcciones en traducciones.',
      'Consultas de privacidad, ejercicio de derechos RGPD o asuntos legales y publicitarios.',
    ],
    directEmailLabel: 'Escribir directamente a contacto@bastelar.com',
    formTitle: 'Formulario de Contacto',
    topicLabel: 'Motivo de la consulta',
    topics: [
      'Soporte técnico del simulador',
      'Sugerencia o mejora',
      'Derechos de privacidad (RGPD)',
      'Consulta general o legal',
    ],
    nameLabel: 'Nombre',
    emailLabel: 'Tu correo electrónico',
    messageLabel: 'Mensaje',
    submitBtn: 'Enviar consulta por correo',
    sentNotice:
      'Se ha preparado tu mensaje para contacto@bastelar.com. Si tu gestor de correo no se abrió automáticamente, utiliza el enlace directo mailto superior.',
  },
};

function makeLocalizedLegal(
  nav: LegalNavLabels,
  banner: CookieBannerCopy,
  aboutTitle: string,
  privacyTitle: string,
  cookiesTitle: string,
  legalTitle: string,
  contactTitle: string
): LegalContentCopy {
  return {
    ...EN_LEGAL,
    nav,
    banner,
    aboutPage: { ...EN_LEGAL.aboutPage, title: aboutTitle },
    privacyPage: { ...EN_LEGAL.privacyPage, title: privacyTitle },
    cookiesPage: { ...EN_LEGAL.cookiesPage, title: cookiesTitle },
    legalPage: { ...EN_LEGAL.legalPage, title: legalTitle },
    contactPage: { ...EN_LEGAL.contactPage, title: contactTitle },
  };
}

export const LEGAL_TRANSLATIONS: Record<SupportedLang, LegalContentCopy> = {
  en: EN_LEGAL,
  es: ES_LEGAL,
  fr: makeLocalizedLegal(
    {
      backToSimulator: 'Retour au Simulateur',
      about: 'À propos',
      privacy: 'Confidentialité',
      cookies: 'Cookies',
      legal: 'Mentions Légales',
      contact: 'Contact',
      cookieSettings: 'Gérer les Cookies',
    },
    {
      ...EN_LEGAL.banner,
      title: 'Préférences de Confidentialité & Cookies (RGPD / TCF v2.2)',
      description:
        'RoofSolarCue exécute les calculs localement. Avec votre accord, Google AdSense utilise des cookies (dont DoubleClick) pour diffuser et mesurer les annonces.',
      acceptAll: 'Tout accepter',
      rejectNonEssential: 'Refuser non essentiels',
      customize: 'Personnaliser',
      savePreferences: 'Enregistrer',
    },
    'À propos de RoofSolarCue & Bastelar',
    'Politique de Confidentialité (Google AdSense & RGPD)',
    'Politique de Cookies',
    'Mentions Légales',
    'Contact & Support'
  ),
  de: makeLocalizedLegal(
    {
      backToSimulator: 'Zurück zum Rechner',
      about: 'Über uns',
      privacy: 'Datenschutz',
      cookies: 'Cookie-Richtlinie',
      legal: 'Impressum',
      contact: 'Kontakt',
      cookieSettings: 'Cookie-Einstellungen',
    },
    {
      ...EN_LEGAL.banner,
      title: 'Datenschutz- & Cookie-Einstellungen (DSGVO / TCF v2.2)',
      description:
        'RoofSolarCue rechnet lokal im Browser. Mit Ihrer Einwilligung nutzt Google AdSense Cookies (inkl. DoubleClick) zur Anzeigenauslieferung.',
      acceptAll: 'Alle akzeptieren',
      rejectNonEssential: 'Nur notwendige',
      customize: 'Anpassen',
      savePreferences: 'Speichern',
    },
    'Über RoofSolarCue & Bastelar',
    'Datenschutzerklärung (Google AdSense & DSGVO)',
    'Cookie-Richtlinie',
    'Impressum & Rechtliche Hinweise',
    'Kontakt & Support'
  ),
  pt: makeLocalizedLegal(
    {
      backToSimulator: 'Voltar ao Simulador',
      about: 'Sobre nós',
      privacy: 'Privacidade',
      cookies: 'Política de Cookies',
      legal: 'Aviso Legal',
      contact: 'Contacto',
      cookieSettings: 'Gerir Cookies',
    },
    {
      ...EN_LEGAL.banner,
      title: 'Preferências de Privacidade e Cookies (RGPD / TCF v2.2)',
      description:
        'O RoofSolarCue executa os cálculos localmente. Com o seu consentimento, o Google AdSense utiliza cookies (incluindo DoubleClick) para apresentar anúncios.',
      acceptAll: 'Aceitar tudo',
      rejectNonEssential: 'Rejeitar não essenciais',
      customize: 'Personalizar',
      savePreferences: 'Guardar',
    },
    'Sobre o RoofSolarCue e Bastelar',
    'Política de Privacidade (Google AdSense e RGPD)',
    'Política de Cookies',
    'Aviso Legal',
    'Contacto e Suporte'
  ),
  ar: makeLocalizedLegal(
    {
      backToSimulator: 'العودة إلى المحاكي',
      about: 'من نحن',
      privacy: 'الخصوصية',
      cookies: 'ملفات تعريف الارتباط',
      legal: 'إشعار قانوني',
      contact: 'اتصل بنا',
      cookieSettings: 'إعدادات الكوكيز',
    },
    {
      ...EN_LEGAL.banner,
      title: 'تفضيلات الخصوصية وملفات تعريف الارتباط (GDPR / TCF v2.2)',
      description:
        'يعمل المحاكي محليًا في متصفحك. بموافقتك، يستخدم Google AdSense ملفات تعريف الارتباط (بما في ذلك DoubleClick) لعرض الإعلانات.',
      acceptAll: 'قبول الكل',
      rejectNonEssential: 'رفض غير الضرورية',
      customize: 'تخصيص',
      savePreferences: 'حفظ التفضيلات',
    },
    'من نحن — RoofSolarCue و Bastelar',
    'سياسة الخصوصية (Google AdSense)',
    'سياسة ملفات تعريف الارتباط',
    'الإشعار القانوني',
    'اتصل بنا والدعم'
  ),
  hi: makeLocalizedLegal(
    {
      backToSimulator: 'सिम्युलेटर पर लौटें',
      about: 'हमारे बारे में',
      privacy: 'गोपनीयता नीति',
      cookies: 'कुकी नीति',
      legal: 'कानूनी सूचना',
      contact: 'संपर्क करें',
      cookieSettings: 'कुकी सेटिंग्स',
    },
    {
      ...EN_LEGAL.banner,
      title: 'गोपनीयता और कुकी प्राथमिकताएं (GDPR / TCF v2.2)',
      description:
        'RoofSolarCue ब्राउज़र में स्थानीय रूप से चलता है। आपकी सहमति से Google AdSense विज्ञापन दिखाने के लिए DoubleClick कुकी का उपयोग करता है।',
      acceptAll: 'सभी स्वीकार करें',
      rejectNonEssential: 'केवल आवश्यक',
      customize: 'कस्टमाइज़ करें',
      savePreferences: 'सहेजें',
    },
    'हमारे बारे में — RoofSolarCue व Bastelar',
    'गोपनीयता नीति (Google AdSense)',
    'कुकी नीति',
    'कानूनी सूचना',
    'संपर्क और सहायता'
  ),
  ru: makeLocalizedLegal(
    {
      backToSimulator: 'Вернуться к симулятору',
      about: 'О проекте',
      privacy: 'Конфиденциальность',
      cookies: 'Политика Cookies',
      legal: 'Правовая информация',
      contact: 'Контакты',
      cookieSettings: 'Настройки Cookies',
    },
    {
      ...EN_LEGAL.banner,
      title: 'Настройки конфиденциальности и Cookies (GDPR / TCF v2.2)',
      description:
        'RoofSolarCue выполняет расчеты локально. С вашего согласия Google AdSense использует файлы cookie (включая DoubleClick) для показа рекламы.',
      acceptAll: 'Принять все',
      rejectNonEssential: 'Отклонить лишние',
      customize: 'Настроить',
      savePreferences: 'Сохранить',
    },
    'О проекте RoofSolarCue и Bastelar',
    'Политика конфиденциальности (Google AdSense)',
    'Политика в отношении Cookies',
    'Правовая информация',
    'Контакты и поддержка'
  ),
  zh: makeLocalizedLegal(
    {
      backToSimulator: '返回模拟器',
      about: '关于我们',
      privacy: '隐私政策',
      cookies: 'Cookie 政策',
      legal: '法律声明',
      contact: '联系我们',
      cookieSettings: 'Cookie 设置',
    },
    {
      ...EN_LEGAL.banner,
      title: '隐私与 Cookie 偏好设置 (GDPR / TCF v2.2)',
      description:
        'RoofSolarCue 在浏览器本地运行计算。经您同意后，Google AdSense 会使用包括 DoubleClick 在内的 Cookie 来展示与衡量广告。',
      acceptAll: '全部接受',
      rejectNonEssential: '仅保留必要项',
      customize: '自定义设置',
      savePreferences: '保存偏好',
    },
    '关于 RoofSolarCue 与 Bastelar',
    '隐私政策（Google AdSense 与数据保护）',
    'Cookie 政策',
    '法律声明',
    '联系我们与技术支持'
  ),
  ja: makeLocalizedLegal(
    {
      backToSimulator: 'シミュレーターに戻る',
      about: '運営者情報',
      privacy: 'プライバシーポリシー',
      cookies: 'Cookieポリシー',
      legal: '法的表記',
      contact: 'お問い合わせ',
      cookieSettings: 'Cookie設定',
    },
    {
      ...EN_LEGAL.banner,
      title: 'プライバシーとCookie設定 (GDPR / TCF v2.2)',
      description:
        'RoofSolarCueはブラウザ内でローカル計算を行います。ご同意いただいた場合、Google AdSenseはDoubleClickを含むCookieを使用して広告を配信します。',
      acceptAll: 'すべて同意',
      rejectNonEssential: '必須のみ許可',
      customize: '詳細設定',
      savePreferences: '設定を保存',
    },
    'RoofSolarCue・Bastelarについて',
    'プライバシーポリシー（Google AdSense対応）',
    'Cookieポリシー',
    '法的表記・免責事項',
    'お問い合わせ・サポート'
  ),
};
