import { SupportedLang } from '../config/site';

export interface LegalNavLabels {
  backToSimulator: string;
  backToCatalog: string;
  catalogShort: string;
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
  optionalLabel: string;
  optionalDesc: string;
  policyLinkLabel: string;
  privacyNote: string;
}

export interface RelatedToolsCopy {
  heading: string;
  subtitle: string;
  catalogCardTitle: string;
  catalogCardBody: string;
  catalogCardCta: string;
  openToolLabel: string;
}

export interface LegalContentCopy {
  nav: LegalNavLabels;
  banner: CookieBannerCopy;
  relatedTools: RelatedToolsCopy;
  lastUpdated: string;
  aboutPage: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    methodologyTitle: string;
    methodologyPoints: string[];
    methodologicalNoteTitle: string;
    methodologicalNote: string;
  };
  privacyPage: {
    title: string;
    subtitle: string;
    sections: { heading: string; body: string }[];
    parentPolicyHeading: string;
    parentPolicyBody: string;
    parentPolicyLinkLabel: string;
  };
  cookiesPage: {
    title: string;
    subtitle: string;
    intro: string;
    noTrackingNotice: string;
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
    backToCatalog: 'All tools · bastelar.com',
    catalogShort: 'bastelar.com',
    about: 'About Us',
    privacy: 'Privacy Policy',
    cookies: 'Cookies & Local Storage',
    legal: 'Legal Notice',
    contact: 'Contact',
    cookieSettings: 'Privacy Preferences',
  },
  banner: {
    title: 'Privacy & Storage Preferences',
    description:
      'RoofSolarCue runs entirely inside your browser. We use strictly technical local storage for your saved solar scenarios and language preference. Optional analytics are only activated with your consent.',
    acceptAll: 'Accept Optional',
    rejectNonEssential: 'Keep Necessary Only',
    customize: 'Customize',
    savePreferences: 'Save Preferences',
    essentialLabel: 'Strictly Technical Storage (Always Active)',
    essentialDesc:
      'Stores your language selection, consent status, workspace notes, and saved solar scenarios inside browser localStorage. No personal data is sent to any server.',
    optionalLabel: 'Optional Aggregated Analytics',
    optionalDesc:
      'Allows aggregated, anonymous usage statistics to improve tool accuracy and clarity when explicitly enabled.',
    policyLinkLabel: 'Read Cookies & Local Storage Policy',
    privacyNote:
      'You can update your choices at any time from the footer or review the global Privacy Policy at bastelar.com/privacy/.',
  },
  relatedTools: {
    heading: 'More Practical Tools on bastelar.com',
    subtitle: 'Explore independent simulators, decision guides, and planning utilities from the same catalog.',
    catalogCardTitle: 'Browse the full bastelar.com catalog',
    catalogCardBody:
      'Discover practical, browser-based simulators, comparison tools, and step-by-step technical guides maintained by Bastelar Digital.',
    catalogCardCta: 'Explore all tools',
    openToolLabel: 'Open tool',
  },
  lastUpdated: 'Last updated: December 2026',
  aboutPage: {
    title: 'About RoofSolarCue & Bastelar',
    subtitle: 'Independent technical utilities for transparent residential solar and battery planning.',
    paragraphs: [
      'RoofSolarCue is part of the bastelar.com catalog of practical technical simulators and planning guides, built to help homeowners, renters, and installers evaluate residential photovoltaic self-consumption, battery storage, and long-term payback periods without inflated sales promises.',
      'Unlike lead-generation forms that hide formulas behind quote requests, RoofSolarCue runs 100% deterministically in your browser. Developed by Bastelar Digital in Madrid, Spain, our utilities combine established electrical engineering baselines with clean, verifiable assumptions so you can compare South vs. East/West roof pitches, partial shading losses, and surplus compensation rates side by side.',
      'Every formula, seasonal curve, and equipment specification is reviewed against standard residential N-Type PV array sizing, LiFePO4 battery depth-of-discharge limits (90% DoD, 90% round-trip efficiency), conservative annual module degradation (0.5%/year), and grid tariff escalation. Content and translations across all 10 languages are maintained and verified directly by our editorial and technical team.',
    ],
    methodologyTitle: 'How We Select & Verify Content',
    methodologyPoints: [
      'Deterministic client-side physics: 12 monthly solar and residential consumption curves rather than flat yearly averages.',
      'Zero hidden bias: With Battery vs. Without Battery baselines are modeled separately so oversized batteries never disguise PV payback.',
      'Full portability: Stateless URL encoding (#c=...) and local JSON backups keep your financial and roof data strictly under your control.',
    ],
    methodologicalNoteTitle: 'Methodological Note',
    methodologicalNote:
      'All results produced by RoofSolarCue are indicative planning estimates executed locally in your browser using deterministic formulas. They do not constitute official, legal, regulatory, financial, or binding engineering advice. Always confirm final system sizing, structural load, and tariff conditions with a licensed local professional.',
  },
  privacyPage: {
    title: 'Privacy Policy',
    subtitle: 'How RoofSolarCue (bastelar.com/g/roofsolarcue/) handles privacy and local browser storage.',
    sections: [
      {
        heading: '1. Data Controller & Zero-Backend Architecture',
        body: 'The controller of this website is Bastelar Digital (bastelar.com), reachable at contacto@bastelar.com, based in Madrid, Spain. RoofSolarCue performs all solar yield, battery dispatch, and ROI simulations 100% locally in your browser. We do not operate user accounts, do not store your electricity bills or roof dimensions on remote databases, and do not transmit simulation inputs to external servers.',
      },
      {
        heading: '2. Browser Local Storage & Shareable #c= Links',
        body: 'Saved scenarios, workspace notes, and language preferences are stored solely in your device localStorage. When you generate a shareable link or WhatsApp summary, parameters are encoded inside the URL fragment (#c=...) which is processed locally by the recipient browser without passing through our servers.',
      },
      {
        heading: '3. No Advertising Networks or Third-Party Ad Cookies',
        body: 'RoofSolarCue does not load third-party advertising networks, does not set profiling or advertising cookies, and does not sell or share personal browsing data with marketing brokers. If optional aggregated analytics are ever enabled in the future, a clear consent notice will be presented prior to activation.',
      },
      {
        heading: '4. Your GDPR & Privacy Rights',
        body: 'Under the EU General Data Protection Regulation (GDPR) and Spanish LOPDGDD, you may exercise rights of access, rectification, erasure, restriction, and objection by writing to contacto@bastelar.com. If you contact us by email, we use your address solely to reply to your inquiry.',
      },
    ],
    parentPolicyHeading: 'Global bastelar.com Privacy Policy',
    parentPolicyBody:
      'This tool is part of the bastelar.com network. For the complete, authoritative privacy policy covering the entire domain and catalog, please consult our main Privacy Policy page:',
    parentPolicyLinkLabel: 'Read https://bastelar.com/privacy/',
  },
  cookiesPage: {
    title: 'Cookies & Local Storage Policy',
    subtitle: 'Transparent breakdown of strictly technical browser storage used on bastelar.com/g/roofsolarcue/.',
    intro:
      'In compliance with Spanish Law 34/2002 (LSSI-CE), the EU ePrivacy Directive, and the GDPR, this page lists the exact storage keys actually used by RoofSolarCue. You can clear them at any time through your browser settings.',
    noTrackingNotice:
      'No advertising cookies, behavioral tracking pixels, or third-party analytics scripts are currently active on this page. Only strictly necessary technical localStorage keys are used to remember your local scenarios, notes, and language choice. Optional analytics would only be loaded if explicitly enabled and consented to.',
    tableHeaders: ['Identifier / Storage', 'Category', 'Purpose', 'Duration'],
    rows: [
      [
        'roofsolarcue_saved_scenarios_v1 (localStorage)',
        'Strictly Technical',
        'Saves your solar quotes and scenario comparisons locally on your device.',
        'Persistent until cleared by user',
      ],
      [
        'roofsolarcue_workspace_notes_v1 (localStorage)',
        'Strictly Technical',
        'Stores your optional personal installation notes locally inside your browser.',
        'Persistent until cleared by user',
      ],
      [
        'roofsolarcue_lang_v1 (localStorage)',
        'Strictly Technical',
        'Remembers your chosen interface language across visits.',
        'Persistent until cleared by user',
      ],
    ],
    manageBtn: 'Manage Privacy Preferences',
  },
  legalPage: {
    title: 'Legal Notice (Aviso Legal)',
    subtitle: 'Operator identity, terms of use, intellectual property, and engineering liability limits.',
    identityTitle: 'Website Operator & Responsible Party',
    identityRows: [
      ['Brand & Service', 'RoofSolarCue — Bastelar Digital (bastelar.com)'],
      ['Location', 'Madrid, Spain (European Union)'],
      ['Contact Email', 'contacto@bastelar.com'],
      ['Canonical URL', 'https://bastelar.com/g/roofsolarcue/'],
      ['Activity', 'Online technical engineering simulators and practical planning guides'],
    ],
    sections: [
      {
        heading: '1. Purpose & Informational Scope',
        body: 'RoofSolarCue provides deterministic residential solar self-consumption, battery storage, and ROI estimation models for educational and planning purposes. Output figures do not constitute binding installer quotes, structural engineering sign-off, or regulated financial advice.',
      },
      {
        heading: '2. Intellectual Property',
        body: 'The source code, RoofSolarCueSvg schematics, simulation models, editorial guides, and visual design belong to Bastelar Digital (bastelar.com). Users are free to share generated scenario links (#c=...) and print personal reports for private or quote-comparison use.',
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
      'Privacy inquiries, GDPR / LOPDGDD rights requests, or legal notices.',
    ],
    directEmailLabel: 'Send email directly to contacto@bastelar.com',
    formTitle: 'Send a Message',
    topicLabel: 'Topic',
    topics: [
      'Technical Support',
      'Feature or Formula Suggestion',
      'Privacy & GDPR Rights',
      'General or Legal Inquiry',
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
    backToCatalog: 'Volver al catálogo · bastelar.com',
    catalogShort: 'Catálogo',
    about: 'Quiénes somos',
    privacy: 'Privacidad',
    cookies: 'Política de Cookies',
    legal: 'Aviso Legal',
    contact: 'Contacto',
    cookieSettings: 'Preferencias de privacidad',
  },
  banner: {
    title: 'Privacidad y preferencias de almacenamiento',
    description:
      'RoofSolarCue se ejecuta íntegramente en tu navegador. Solo empleamos almacenamiento local técnico para guardar tus escenarios solares y el idioma. La analítica opcional únicamente se activa con tu consentimiento.',
    acceptAll: 'Aceptar opcionales',
    rejectNonEssential: 'Solo necesarias',
    customize: 'Configurar',
    savePreferences: 'Guardar preferencias',
    essentialLabel: 'Almacenamiento técnico esencial (Siempre activo)',
    essentialDesc:
      'Guarda tu idioma, el estado de tus preferencias, notas y escenarios solares en el localStorage del navegador. No envía datos personales a servidores.',
    optionalLabel: 'Analítica agregada opcional',
    optionalDesc:
      'Permite métricas de uso agregadas y anónimas para mejorar la claridad de la herramienta cuando esté explícitamente activada.',
    policyLinkLabel: 'Ver Política de Cookies y almacenamiento local',
    privacyNote:
      'Puedes revisar la Política de Privacidad general en cualquier momento en bastelar.com/privacy/.',
  },
  relatedTools: {
    heading: 'Más herramientas prácticas en bastelar.com',
    subtitle: 'Explora otros simuladores, comparadores y guías técnicas del mismo catálogo.',
    catalogCardTitle: 'Explorar el catálogo completo de bastelar.com',
    catalogCardBody:
      'Descubre simuladores deterministas, comparadores y recorridos prácticos desarrollados y mantenidos por Bastelar Digital, ejecutados directamente en tu navegador.',
    catalogCardCta: 'Ver todas las herramientas',
    openToolLabel: 'Abrir herramienta',
  },
  lastUpdated: 'Última actualización: diciembre de 2026',
  aboutPage: {
    title: 'Quiénes somos — RoofSolarCue y Bastelar',
    subtitle: 'Utilidades técnicas independientes para planificar autoconsumo solar y baterías con rigor.',
    paragraphs: [
      'Bastelar (bastelar.com) es un proyecto independiente de utilidades prácticas e ingeniería aplicada en la web. RoofSolarCue nace para ayudar a propietarios, familias e instaladores a simular de forma transparente el autoconsumo fotovoltaico, el aporte real de una batería LiFePO4 y los años de amortización sin cifras comerciales infladas.',
      'A diferencia de captadores de leads que ocultan las fórmulas detrás de formularios de teléfono, RoofSolarCue funciona de manera 100 % determinista en tu navegador. Desarrollado por Bastelar Digital desde Madrid, España, permite ajustar inclinación, orientación Sur o Este/Oeste, sombras parciales, tarifa eléctrica y compensación de excedentes en tiempo real.',
      'Todos los modelos y textos editoriales se verifican con criterios técnicos reales: perfiles estacionales de 12 meses, profundidad de descarga del 90 % y rendimiento de ciclo del 90 % en baterías LiFePO4, degradación anual del 0,5 % en módulos y separación explícita entre escenario con batería y línea base sin batería. Nuestro equipo revisa y mantiene directamente las guías en los 10 idiomas.',
    ],
    methodologyTitle: 'Cómo seleccionamos y verificamos los contenidos',
    methodologyPoints: [
      'Motor determinista transparente: modelado mensual de radiación y consumo frente a medias anuales engañosas.',
      'Comparativa honesta con y sin batería para conocer el retorno incremental real del almacenamiento.',
      'Privacidad por diseño: enlaces compartibles sin servidor (#c=...) y copias de seguridad locales en JSON.',
    ],
    methodologicalNoteTitle: 'Nota metodológica',
    methodologicalNote:
      'Todas las cifras mostradas por RoofSolarCue son estimaciones orientativas ejecutadas localmente en tu navegador mediante fórmulas deterministas. No constituyen asesoramiento oficial, legal, financiero ni técnico vinculante. Confirma siempre el dimensionamiento final, la estructura de la cubierta y la tarifa con un profesional habilitado.',
  },
  privacyPage: {
    title: 'Política de Privacidad',
    subtitle: 'Cómo trata RoofSolarCue (bastelar.com/g/roofsolarcue/) la privacidad y el almacenamiento local.',
    sections: [
      {
        heading: '1. Responsable del tratamiento y arquitectura local',
        body: 'El responsable de este sitio web es Bastelar Digital (bastelar.com), con correo electrónico de contacto contacto@bastelar.com y domicilio en Madrid, España. RoofSolarCue ejecuta todas las simulaciones solares y financieras íntegramente en el navegador del usuario sin cuentas, sin formularios ocultos y sin bases de datos remotas.',
      },
      {
        heading: '2. Almacenamiento local y enlaces compartibles (#c=...)',
        body: 'Los escenarios guardados, notas y preferencia de idioma se almacenan únicamente en el localStorage de tu dispositivo. Los enlaces generados para compartir por WhatsApp codifican los parámetros técnicos en el fragmento #c= de la URL sin pasar por servidores propios.',
      },
      {
        heading: '3. Ausencia de redes publicitarias y cookies de rastreo',
        body: 'RoofSolarCue no carga redes publicitarias de terceros, no instala cookies de perfilado ni de publicidad y no cede ni vende datos de navegación. Si en el futuro se activara analítica agregada opcional, se mostraría un aviso de consentimiento previo.',
      },
      {
        heading: '4. Derechos del usuario (RGPD y LOPDGDD)',
        body: 'Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición y limitación del tratamiento escribiendo a contacto@bastelar.com. Si nos escribes por correo electrónico, utilizaremos tu dirección únicamente para responder a tu consulta.',
      },
    ],
    parentPolicyHeading: 'Política de Privacidad general de bastelar.com',
    parentPolicyBody:
      'Esta herramienta forma parte del catálogo de bastelar.com. Puedes consultar la Política de Privacidad principal y vigente para todo el dominio en:',
    parentPolicyLinkLabel: 'Consultar https://bastelar.com/privacy/',
  },
  cookiesPage: {
    title: 'Política de Cookies y almacenamiento local',
    subtitle: 'Detalle exacto del almacenamiento técnico empleado en bastelar.com/g/roofsolarcue/.',
    intro:
      'En cumplimiento del artículo 22.2 de la Ley 34/2002 (LSSI-CE), la Directiva ePrivacy y el RGPD, detallamos a continuación las únicas claves de almacenamiento que utiliza realmente RoofSolarCue. Puedes borrarlas en cualquier momento desde los ajustes de tu navegador.',
    noTrackingNotice:
      'Actualmente no existen cookies publicitarias, píxeles de seguimiento ni scripts de analítica de terceros activos en esta página. Únicamente se usan claves técnicas estrictamente necesarias en localStorage para recordar tus escenarios, notas e idioma. Si en el futuro se habilitara analítica opcional, se solicitaría consentimiento previo.',
    tableHeaders: ['Identificador / Almacenamiento', 'Categoría', 'Finalidad', 'Duración'],
    rows: [
      [
        'roofsolarcue_saved_scenarios_v1 (localStorage)',
        'Técnica / Necesaria',
        'Guarda tus escenarios solares y comparativas localmente en tu navegador.',
        'Persistente hasta borrado',
      ],
      [
        'roofsolarcue_workspace_notes_v1 (localStorage)',
        'Técnica / Necesaria',
        'Almacena localmente las notas personales de instalación que escribas.',
        'Persistente hasta borrado',
      ],
      [
        'roofsolarcue_lang_v1 (localStorage)',
        'Técnica / Necesaria',
        'Recuerda el idioma seleccionado entre visitas.',
        'Persistente hasta borrado',
      ],
    ],
    manageBtn: 'Modificar preferencias de privacidad',
  },
  legalPage: {
    title: 'Aviso Legal e identidad del responsable',
    subtitle: 'Información general en cumplimiento de la Ley 34/2002 (LSSI-CE) y condiciones de uso.',
    identityTitle: 'Identidad del titular y responsable',
    identityRows: [
      ['Titular / Proyecto', 'Bastelar Digital — RoofSolarCue (bastelar.com)'],
      ['Domicilio / Ciudad', 'Madrid, España (Unión Europea)'],
      ['Correo electrónico de contacto', 'contacto@bastelar.com'],
      ['URL canónica', 'https://bastelar.com/g/roofsolarcue/'],
      ['Actividad', 'Desarrollo de simuladores técnicos web y guías informativas de eficiencia energética'],
    ],
    sections: [
      {
        heading: '1. Objeto y carácter orientativo',
        body: 'RoofSolarCue ofrece una herramienta gratuita de simulación determinista de autoconsumo fotovoltaico, baterías y retorno de inversión. Las cifras tienen carácter informativo y de planificación y no sustituyen el estudio técnico presencial ni el presupuesto certificado de un instalador habilitado.',
      },
      {
        heading: '2. Propiedad intelectual',
        body: 'El diseño, código fuente, esquemas gráficos RoofSolarCueSvg y textos editoriales pertenecen a Bastelar Digital (bastelar.com). Se autoriza compartir enlaces de escenarios (#c=...) e imprimir informes personales.',
      },
      {
        heading: '3. Exclusión de responsabilidad',
        body: 'La generación real depende de condiciones meteorológicas locales, normativa eléctrica vigente y ejecución física de la instalación. Bastelar Digital no asume responsabilidad por decisiones económicas tomadas sin verificación técnica profesional.',
      },
    ],
  },
  contactPage: {
    title: 'Contacto y soporte',
    subtitle: 'Canal directo con el equipo responsable de RoofSolarCue y bastelar.com.',
    reasonsTitle: '¿Para qué puedes escribirnos?',
    reasons: [
      'Soporte técnico o reporte de incidencias en simulaciones, gráficos SVG o enlaces compartidos (#c=...).',
      'Sugerencias de mejoras, nuevos perfiles tarifarios o correcciones en traducciones.',
      'Consultas de privacidad, ejercicio de derechos RGPD o asuntos legales.',
    ],
    directEmailLabel: 'Escribir directamente a contacto@bastelar.com',
    formTitle: 'Formulario de contacto',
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
  relatedTools: RelatedToolsCopy,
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
    relatedTools,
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
      backToCatalog: 'Tous les outils · bastelar.com',
      catalogShort: 'Catalogue',
      about: 'À propos',
      privacy: 'Confidentialité',
      cookies: 'Cookies & stockage local',
      legal: 'Mentions légales',
      contact: 'Contact',
      cookieSettings: 'Préférences de confidentialité',
    },
    {
      ...EN_LEGAL.banner,
      title: 'Préférences de confidentialité et stockage',
      description:
        'RoofSolarCue s’exécute localement dans votre navigateur. Seul le stockage technique essentiel est utilisé pour vos scénarios et votre langue. Les statistiques optionnelles nécessitent votre accord.',
      acceptAll: 'Accepter les options',
      rejectNonEssential: 'Essentiel uniquement',
      customize: 'Personnaliser',
      savePreferences: 'Enregistrer',
    },
    {
      heading: 'Plus d’outils pratiques sur bastelar.com',
      subtitle: 'Découvrez d’autres simulateurs, comparateurs et guides techniques du même catalogue.',
      catalogCardTitle: 'Parcourir tout le catalogue bastelar.com',
      catalogCardBody:
        'Explorez des simulateurs indépendants, des guides de décision et des outils pratiques exécutés localement dans votre navigateur.',
      catalogCardCta: 'Voir tous les outils',
      openToolLabel: 'Ouvrir l’outil',
    },
    'À propos de RoofSolarCue & Bastelar',
    'Politique de confidentialité',
    'Politique de cookies et stockage local',
    'Mentions légales',
    'Contact & Support'
  ),
  de: makeLocalizedLegal(
    {
      backToSimulator: 'Zurück zum Simulator',
      backToCatalog: 'Zur Übersicht · bastelar.com',
      catalogShort: 'Übersicht',
      about: 'Über uns',
      privacy: 'Datenschutz',
      cookies: 'Cookies & lokaler Speicher',
      legal: 'Impressum',
      contact: 'Kontakt',
      cookieSettings: 'Datenschutzeinstellungen',
    },
    {
      ...EN_LEGAL.banner,
      title: 'Datenschutz- und Speichereinstellungen',
      description:
        'RoofSolarCue läuft vollständig lokal im Browser. Wir nutzen ausschließlich technisch notwendigen lokalen Speicher für Ihre Szenarien und die Sprache. Optionale Analysen werden nur mit Einwilligung aktiviert.',
      acceptAll: 'Optionale akzeptieren',
      rejectNonEssential: 'Nur notwendige',
      customize: 'Anpassen',
      savePreferences: 'Speichern',
    },
    {
      heading: 'Weitere praktische Tools auf bastelar.com',
      subtitle: 'Entdecken Sie unabhängige Simulatoren, Vergleiche und technische Leitfäden aus demselben Katalog.',
      catalogCardTitle: 'Gesamten bastelar.com-Katalog ansehen',
      catalogCardBody:
        'Finden Sie praxisnahe, deterministische Browser-Simulatoren und kompakte Entscheidungsleitfäden von Bastelar Digital.',
      catalogCardCta: 'Alle Tools öffnen',
      openToolLabel: 'Tool öffnen',
    },
    'Über RoofSolarCue & Bastelar',
    'Datenschutzerklärung',
    'Cookie- und Speicher-Richtlinie',
    'Impressum & Rechtliche Hinweise',
    'Kontakt & Support'
  ),
  pt: makeLocalizedLegal(
    {
      backToSimulator: 'Voltar ao Simulador',
      backToCatalog: 'Todas as ferramentas · bastelar.com',
      catalogShort: 'Catálogo',
      about: 'Sobre nós',
      privacy: 'Privacidade',
      cookies: 'Cookies e armazenamento',
      legal: 'Aviso Legal',
      contact: 'Contacto',
      cookieSettings: 'Preferências de privacidade',
    },
    {
      ...EN_LEGAL.banner,
      title: 'Preferências de privacidade e armazenamento',
      description:
        'O RoofSolarCue funciona inteiramente no seu navegador. Utilizamos apenas armazenamento local técnico para guardar os seus cenários e idioma. A analítica opcional só é ativada com o seu consentimento.',
      acceptAll: 'Aceitar opcionais',
      rejectNonEssential: 'Apenas essenciais',
      customize: 'Personalizar',
      savePreferences: 'Guardar',
    },
    {
      heading: 'Mais ferramentas práticas em bastelar.com',
      subtitle: 'Explore outros simuladores, comparadores e guias técnicos do mesmo catálogo.',
      catalogCardTitle: 'Ver o catálogo completo de bastelar.com',
      catalogCardBody:
        'Descubra simuladores independentes e guias práticos desenvolvidos pela Bastelar Digital e executados localmente no navegador.',
      catalogCardCta: 'Ver todas as ferramentas',
      openToolLabel: 'Abrir ferramenta',
    },
    'Sobre o RoofSolarCue e Bastelar',
    'Política de Privacidade',
    'Política de Cookies e armazenamento local',
    'Aviso Legal',
    'Contacto e Suporte'
  ),
  ar: makeLocalizedLegal(
    {
      backToSimulator: 'العودة إلى المحاكي',
      backToCatalog: 'جميع الأدوات · bastelar.com',
      catalogShort: 'bastelar.com',
      about: 'من نحن',
      privacy: 'الخصوصية',
      cookies: 'التخزين المحلي وملفات الارتباط',
      legal: 'إشعار قانوني',
      contact: 'اتصل بنا',
      cookieSettings: 'تفضيلات الخصوصية',
    },
    {
      ...EN_LEGAL.banner,
      title: 'تفضيلات الخصوصية والتخزين',
      description:
        'يعمل RoofSolarCue محليًا بالكامل في متصفحك. نستخدم فقط التخزين التقني الضروري لحفظ السيناريوهات واللغة. لا تُفعَّل التحليلات الاختيارية إلا بموافقتك.',
      acceptAll: 'قبول الاختياري',
      rejectNonEssential: 'الضروري فقط',
      customize: 'تخصيص',
      savePreferences: 'حفظ التفضيلات',
    },
    {
      heading: 'المزيد من الأدوات العملية على bastelar.com',
      subtitle: 'استكشف أدوات المحاكاة وأدلة القرار التقنية الأخرى ضمن نفس الدليل.',
      catalogCardTitle: 'تصفح دليل bastelar.com الكامل',
      catalogCardBody:
        'اطّلع على مجموعة أدوات المحاكاة والمقارنة العملية التي تعمل محليًا في متصفحك بدون خوادم خلفية.',
      catalogCardCta: 'عرض جميع الأدوات',
      openToolLabel: 'فتح الأداة',
    },
    'من نحن — RoofSolarCue و Bastelar',
    'سياسة الخصوصية',
    'سياسة التخزين المحلي وملفات الارتباط',
    'الإشعار القانوني',
    'اتصل بنا والدعم'
  ),
  hi: makeLocalizedLegal(
    {
      backToSimulator: 'सिम्युलेटर पर लौटें',
      backToCatalog: 'सभी टूल · bastelar.com',
      catalogShort: 'bastelar.com',
      about: 'हमारे बारे में',
      privacy: 'गोपनीयता नीति',
      cookies: 'कुकी व लोकल स्टोरेज',
      legal: 'कानूनी सूचना',
      contact: 'संपर्क करें',
      cookieSettings: 'गोपनीयता प्राथमिकताएं',
    },
    {
      ...EN_LEGAL.banner,
      title: 'गोपनीयता और स्टोरेज प्राथमिकताएं',
      description:
        'RoofSolarCue पूरी तरह आपके ब्राउज़र में स्थानीय रूप से चलता है। हम केवल आपके परिदृश्य और भाषा सहेजने के लिए आवश्यक तकनीकी स्टोरेज उपयोग करते हैं। वैकल्पिक विश्लेषण केवल आपकी सहमति से सक्रिय होता है।',
      acceptAll: 'वैकल्पिक स्वीकार करें',
      rejectNonEssential: 'केवल आवश्यक',
      customize: 'कस्टमाइज़ करें',
      savePreferences: 'सहेजें',
    },
    {
      heading: 'bastelar.com पर और उपयोगी टूल',
      subtitle: 'इसी कैटलॉग के अन्य सिम्युलेटर, तुलना टूल और तकनीकी गाइड देखें।',
      catalogCardTitle: 'पूरा bastelar.com कैटलॉग देखें',
      catalogCardBody:
        'Bastelar Digital द्वारा बनाए गए व्यावहारिक, ब्राउज़र-आधारित सिम्युलेटर और चरण-दर-चरण योजना गाइड खोजें।',
      catalogCardCta: 'सभी टूल देखें',
      openToolLabel: 'टूल खोलें',
    },
    'हमारे बारे में — RoofSolarCue व Bastelar',
    'गोपनीयता नीति',
    'कुकी और लोकल स्टोरेज नीति',
    'कानूनी सूचना',
    'संपर्क और सहायता'
  ),
  ru: makeLocalizedLegal(
    {
      backToSimulator: 'Вернуться к симулятору',
      backToCatalog: 'Все инструменты · bastelar.com',
      catalogShort: 'bastelar.com',
      about: 'О проекте',
      privacy: 'Конфиденциальность',
      cookies: 'Cookies и локальное хранилище',
      legal: 'Правовая информация',
      contact: 'Контакты',
      cookieSettings: 'Настройки приватности',
    },
    {
      ...EN_LEGAL.banner,
      title: 'Настройки конфиденциальности и хранения',
      description:
        'RoofSolarCue работает полностью локально в браузере. Используется только техническое локальное хранилище для ваших сценариев и языка. Дополнительная аналитика включается только с вашего согласия.',
      acceptAll: 'Принять доп.',
      rejectNonEssential: 'Только необходимые',
      customize: 'Настроить',
      savePreferences: 'Сохранить',
    },
    {
      heading: 'Другие инструменты на bastelar.com',
      subtitle: 'Ознакомьтесь с независимыми симуляторами и практическими руководствами из того же каталога.',
      catalogCardTitle: 'Открыть полный каталог bastelar.com',
      catalogCardBody:
        'Практические браузерные симуляторы, инструменты сравнения и пошаговые технические руководства от Bastelar Digital.',
      catalogCardCta: 'Все инструменты',
      openToolLabel: 'Открыть',
    },
    'О проекте RoofSolarCue и Bastelar',
    'Политика конфиденциальности',
    'Политика Cookies и локального хранилища',
    'Правовая информация',
    'Контакты и поддержка'
  ),
  zh: makeLocalizedLegal(
    {
      backToSimulator: '返回模拟器',
      backToCatalog: '全部工具 · bastelar.com',
      catalogShort: 'bastelar.com',
      about: '关于我们',
      privacy: '隐私政策',
      cookies: 'Cookie 与本地存储',
      legal: '法律声明',
      contact: '联系我们',
      cookieSettings: '隐私偏好',
    },
    {
      ...EN_LEGAL.banner,
      title: '隐私与存储偏好设置',
      description:
        'RoofSolarCue 完全在您的浏览器本地运行。我们仅使用必要的技术性本地存储来保存方案与语言设置。可选统计仅在获得您的同意后启用。',
      acceptAll: '接受可选项',
      rejectNonEssential: '仅保留必要项',
      customize: '自定义设置',
      savePreferences: '保存偏好',
    },
    {
      heading: 'bastelar.com 更多实用工具',
      subtitle: '浏览同一目录下的独立模拟器、方案对比与技术规划指南。',
      catalogCardTitle: '浏览 bastelar.com 完整工具目录',
      catalogCardBody:
        '探索由 Bastelar Digital 维护的纯浏览器本地运行模拟器、对比工具与实用步骤指南。',
      catalogCardCta: '查看全部工具',
      openToolLabel: '打开工具',
    },
    '关于 RoofSolarCue 与 Bastelar',
    '隐私政策',
    'Cookie 与本地存储政策',
    '法律声明',
    '联系我们与技术支持'
  ),
  ja: makeLocalizedLegal(
    {
      backToSimulator: 'シミュレーターに戻る',
      backToCatalog: 'すべてのツール · bastelar.com',
      catalogShort: 'bastelar.com',
      about: '運営者情報',
      privacy: 'プライバシーポリシー',
      cookies: 'Cookie・ローカル保存',
      legal: '法的表記',
      contact: 'お問い合わせ',
      cookieSettings: 'プライバシー設定',
    },
    {
      ...EN_LEGAL.banner,
      title: 'プライバシーと保存設定',
      description:
        'RoofSolarCueはブラウザ内で完全にローカル動作します。シナリオや言語設定の保存に技術的に必須のローカルストレージのみを使用します。任意のアクセス解析は同意された場合のみ有効になります。',
      acceptAll: '任意項目も許可',
      rejectNonEssential: '必須のみ許可',
      customize: '詳細設定',
      savePreferences: '設定を保存',
    },
    {
      heading: 'bastelar.com のその他の実用ツール',
      subtitle: '同じカタログ内のシミュレーターや比較・計画ガイドをご覧ください。',
      catalogCardTitle: 'bastelar.com の全ツール一覧を見る',
      catalogCardBody:
        'Bastelar Digitalが提供する、ブラウザ内でローカル動作する実用シミュレーターと技術ガイドをまとめて探せます。',
      catalogCardCta: 'すべてのツールを見る',
      openToolLabel: 'ツールを開く',
    },
    'RoofSolarCue・Bastelarについて',
    'プライバシーポリシー',
    'Cookie・ローカルストレージポリシー',
    '法的表記・免責事項',
    'お問い合わせ・サポート'
  ),
};
