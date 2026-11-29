import { SupportedLang } from '../config/site';
import { InverterTopology, MountingStructureType } from './equipmentSizing';

export interface EquipmentSectionCopy {
  navEquipment: string;
  sectionTitle: string;
  sectionSubtitle: string;
  specPanelsTitle: string;
  specPanelsDetail: string;
  specRoofAreaLabel: string;
  specWeightLabel: string;
  specInverterTitle: string;
  specPhaseSingle: string;
  specPhaseThree: string;
  topologies: Record<InverterTopology, string>;
  specBatteryTitle: string;
  specBatteryNone: string;
  specBatteryModulesLabel: string;
  specBatteryPowerLabel: string;
  specMountingTitle: string;
  mountings: Record<MountingStructureType, { title: string; desc: string }>;
  specProtectionsTitle: string;
  specProtectionsItems: string[];
  guideHeading: string;
  guideSubheading: string;
  step1Title: string;
  step1Body: string;
  step2Title: string;
  step2Body: string;
  step3Title: string;
  step3Body: string;
  step4Title: string;
  step4Body: string;
  shadeMitigationCallout: string;
  dualMpptCallout: string;
  safetyNote: string;
  amazonKitCta: string;
}

export const EQUIPMENT_TRANSLATIONS: Record<SupportedLang, EquipmentSectionCopy> = {
  en: {
    navEquipment: 'Kit & Mounting',
    sectionTitle: 'Tailored Equipment Specifications & Installation Guide',
    sectionSubtitle:
      'Hardware Bill of Materials (BOM) and mounting steps dynamically sized to your roof tilt, orientation, shading, kWp, and battery target.',
    specPanelsTitle: 'Photovoltaic Modules',
    specPanelsDetail: 'N-Type TOPCon Monocrystalline',
    specRoofAreaLabel: 'Min. roof area',
    specWeightLabel: 'Roof load',
    specInverterTitle: 'Inverter & MPPT Architecture',
    specPhaseSingle: 'Single-Phase 230V',
    specPhaseThree: 'Three-Phase 400V',
    topologies: {
      hybrid_micro_opt: 'Hybrid Inverter + DC Optimizers / Microinverters',
      hybrid_string: 'Hybrid Bidirectional String Inverter',
      grid_micro_opt: 'Grid-Tied Inverter + Optimizers / Microinverters',
      grid_string: 'Grid-Tied String Inverter',
    },
    specBatteryTitle: 'LiFePO4 Battery Storage',
    specBatteryNone: 'Solar-Only Setup (0 kWh) — Choose a hybrid-ready inverter if you plan to add storage later.',
    specBatteryModulesLabel: 'Modular pack',
    specBatteryPowerLabel: 'Charge/discharge',
    specMountingTitle: 'Roof Mounting Structure',
    mountings: {
      ballasted_tilt: {
        title: 'Ballasted / Elevated Triangle Rack (15°–30°)',
        desc: 'Flat or low-pitch roofs (<12°) require tilted aluminum triangles to improve irradiance and rain self-cleaning.',
      },
      coplanar_standard: {
        title: 'Coplanar Aluminum Rails + Roof Hooks',
        desc: 'Flush parallel mounting matching your roof pitch with stainless steel tile hooks or metal-seam clamps.',
      },
      steep_reinforced: {
        title: 'Reinforced Steep-Pitch Coplanar Rails',
        desc: 'High-pitch roofs (>45°) require double anchor points per rafter and wind/snow uplift clamps.',
      },
    },
    specProtectionsTitle: 'DC / AC Protections, Cabling & Metering',
    specProtectionsItems: [
      'DC Surge Protection Device (SPD Type II 1000V DC) + DC load-break isolator',
      'AC circuit breaker + 30mA Type-A/B RCD + AC SPD Type II',
      '6 mm² UV-resistant solar PV cable (H1Z2Z2-K) with MC4 connectors & 16 mm² earthing',
      'Bidirectional Wi-Fi Smart Meter with CT clamp on main utility phase',
    ],
    guideHeading: 'Step-by-Step Mounting & Installation Blueprint',
    guideSubheading: 'Adapted dynamically to your selected roof slope, azimuth, and shading conditions.',
    step1Title: '01. Roof Survey, Anchors & Rail Alignment',
    step1Body:
      'Locate rafters or concrete slab points, install waterproof flashing hooks or ballasted triangles, and level anodized aluminum rails leaving at least 20 mm expansion gaps and 30 cm perimeter setback from roof edges.',
    step2Title: '02. PV String Wiring, Earthing & Shade Handling',
    step2Body:
      'Bond all aluminum rails to the protective earth conductor. Route positive and negative 6 mm² solar cables together in UV-rated conduit to minimize inductive loops, keeping string Voc safely below the inverter max DC voltage.',
    step3Title: '03. Inverter, LiFePO4 Battery & DC/AC Combiner Box',
    step3Body:
      'Mount the inverter on a shaded, ventilated non-combustible wall near the main distribution board. Install the DC isolator, Type II SPD, and dedicated AC breaker before connecting the LiFePO4 battery BMS communication cable.',
    step4Title: '04. Bidirectional Smart Meter CT Clamp & Commissioning',
    step4Body:
      'Clip the smart meter CT clamp strictly around the main grid live wire right after the utility meter (arrow pointing toward house or grid per manual) so the inverter accurately throttles zero-export or charges battery only from real surplus.',
    shadeMitigationCallout:
      'Partial shading detected: Install module-level DC optimizers or microinverters on shaded panels so one shaded module does not pull down the entire string.',
    dualMpptCallout:
      'Split orientation / large array: Wire panels into two separate MPPT inputs (e.g. East string on MPPT1, West string on MPPT2) to avoid mismatch losses.',
    safetyNote:
      'Electrical safety: Roof work at height and AC main panel connections must comply with local electrical codes and be inspected or certified by a licensed solar electrician.',
    amazonKitCta: 'Search meters & mounting tools on Amazon.es',
  },

  es: {
    navEquipment: 'Equipo y Montaje',
    sectionTitle: 'Especificaciones del Equipamiento y Guía de Instalación',
    sectionSubtitle:
      'Listado técnico de materiales (BOM) y pasos de montaje dimensionados automáticamente según tu inclinación, orientación, sombra, kWp y batería.',
    specPanelsTitle: 'Módulos Fotovoltaicos',
    specPanelsDetail: 'Monocristalino N-Type TOPCon',
    specRoofAreaLabel: 'Superficie mín.',
    specWeightLabel: 'Carga en tejado',
    specInverterTitle: 'Inversor y Arquitectura MPPT',
    specPhaseSingle: 'Monofásico 230V',
    specPhaseThree: 'Trifásico 400V',
    topologies: {
      hybrid_micro_opt: 'Inversor Híbrido + Optimizadores DC / Microinversores',
      hybrid_string: 'Inversor Híbrido Bidireccional de Cadena',
      grid_micro_opt: 'Inversor de Red + Optimizadores / Microinversores',
      grid_string: 'Inversor de Red Monofásico/Trifásico',
    },
    specBatteryTitle: 'Almacenamiento LiFePO4',
    specBatteryNone: 'Configuración sin batería (0 kWh) — Elige inversor híbrido si planeas añadir batería más adelante.',
    specBatteryModulesLabel: 'Módulos apilables',
    specBatteryPowerLabel: 'Carga/descarga',
    specMountingTitle: 'Estructura de Soporte en Tejado',
    mountings: {
      ballasted_tilt: {
        title: 'Estructura Inclinada / Lastrada (15°–30°)',
        desc: 'En cubiertas planas (<12°) conviene usar triángulos de aluminio inclinados para captar más sol y evitar suciedad estancada.',
      },
      coplanar_standard: {
        title: 'Perfilería Coplanar de Aluminio + Salva-Tejas',
        desc: 'Montaje paralelo a la pendiente del tejado con ganchos inoxidables bajo teja o fijaciones para chapa/panel sándwich.',
      },
      steep_reinforced: {
        title: 'Perfilería Coplanar Reforzada (Alta Pendiente)',
        desc: 'Para tejados >45° se requieren anclajes reforzados a viga/correa y grapas antideslizamiento.',
      },
    },
    specProtectionsTitle: 'Protecciones DC/AC, Cableado y Medición',
    specProtectionsItems: [
      'Protector sobretensiones DC (SPD Tipo II 1000V DC) + seccionador de corte en carga',
      'Magnetotérmico AC calibrado + diferencial 30mA Tipo A/B + SPD AC Tipo II',
      'Cable solar 6 mm² resistente UV (H1Z2Z2-K), conectores MC4 y toma de tierra 16 mm²',
      'Vatímetro bidireccional Wi-Fi con pinza amperimétrica en acometida general',
    ],
    guideHeading: 'Guía Paso a Paso de Montaje e Instalación',
    guideSubheading: 'Instrucciones técnicas adaptadas a los grados de inclinación, orientación y sombras de tu cálculo.',
    step1Title: '01. Replanteo de Cubierta, Anclajes y Nivelación de Guías',
    step1Body:
      'Localiza vigas o forjado, instala ganchos salva-tejas con sellado EPDM o triángulos lastrados y nivela los perfiles de aluminio dejando al menos 30 cm libres hasta los bordes del tejado para evitar turbulencias de viento.',
    step2Title: '02. Cableado Solar DC, Toma de Tierra y Gestión de Sombras',
    step2Body:
      'Une todas las estructuras metálicas a tierra. Tiende positivo y negativo juntos en cable solar de 6 mm² bajo tubo corrugado UV para evitar bucles inductivos, verificando que la tensión Voc en frío no supere el límite del inversor.',
    step3Title: '03. Inversor, Batería LiFePO4 y Cuadro de Protecciones',
    step3Body:
      'Fija el inversor en pared ventilada fuera de sol directo cerca del cuadro general. Conecta protecciones DC/AC y el cable de comunicación BMS hacia los módulos de batería LiFePO4 antes de dar tensión.',
    step4Title: '04. Pinza del Medidor Bidireccional y Puesta en Marcha',
    step4Body:
      'Coloca la pinza amperimétrica del medidor inteligente abrazando únicamente la fase principal tras el contador de compañía (respetando el sentido de la flecha) para gestionar vertido cero y carga de batería con excedentes reales.',
    shadeMitigationCallout:
      'Sombra parcial detectada: Instala optimizadores DC o microinversores en los paneles afectados para que una sombra puntual no arrastre la producción de toda la serie.',
    dualMpptCallout:
      'Orientación dividida o potencia alta: Reparte los paneles en 2 seguidores MPPT independientes (ej. Este en MPPT1 y Oeste en MPPT2) para no perder rendimiento por desajuste.',
    safetyNote:
      'Seguridad y normativa: Los trabajos en altura en cubierta y la conexión al cuadro eléctrico general deben cumplir el REBT / normativa local y ser certificados por un instalador autorizado.',
    amazonKitCta: 'Buscar medidores y herramientas en Amazon.es',
  },

  fr: {
    navEquipment: 'Matériel & Pose',
    sectionTitle: 'Spécifications du Matériel & Guide de Montage',
    sectionSubtitle:
      'Liste technique dimensionnée automatiquement selon votre toiture, ombrage, puissance kWc et batterie.',
    specPanelsTitle: 'Modules Photovoltaïques',
    specPanelsDetail: 'Monocristallin N-Type TOPCon',
    specRoofAreaLabel: 'Surface min.',
    specWeightLabel: 'Charge toiture',
    specInverterTitle: 'Onduleur & Architecture MPPT',
    specPhaseSingle: 'Monophasé 230V',
    specPhaseThree: 'Triphasé 400V',
    topologies: {
      hybrid_micro_opt: 'Onduleur Hybride + Optimiseurs / Micro-onduleurs',
      hybrid_string: 'Onduleur Hybride Chaîne',
      grid_micro_opt: 'Onduleur Réseau + Optimiseurs / Micro-onduleurs',
      grid_string: 'Onduleur Chaîne Réseau',
    },
    specBatteryTitle: 'Stockage LiFePO4',
    specBatteryNone: 'Sans batterie (0 kWh) — Privilégiez un onduleur hybride pour évoluer plus tard.',
    specBatteryModulesLabel: 'Modules',
    specBatteryPowerLabel: 'Puissance',
    specMountingTitle: 'Structure de Fixation Toiture',
    mountings: {
      ballasted_tilt: {
        title: 'Châssis Lesté / Incliné (15°–30°)',
        desc: 'Les toits plats (<12°) nécessitent des triangles inclinés pour le rendement et l’autonettoyage.',
      },
      coplanar_standard: {
        title: 'Rails Aluminium Coplanaires + Crochets',
        desc: 'Pose parallèle à la pente avec crochets inox sous tuiles ou pinces bac acier.',
      },
      steep_reinforced: {
        title: 'Rails Coplanaires Renforcés',
        desc: 'Pente >45° nécessitant des ancrages rapprochés sur chevrons.',
      },
    },
    specProtectionsTitle: 'Coffret DC/AC, Câblage & Comptage',
    specProtectionsItems: [
      'Parafoudre DC Type II 1000V + interrupteur-sectionneur DC',
      'Disjoncteur AC calibré + différentiel 30mA Type A/B + parafoudre AC',
      'Câble solaire 6 mm² UV (H1Z2Z2-K), connecteurs MC4 et terre 16 mm²',
      'Compteur bidirectionnel Wi-Fi avec pince tore sur phase principale',
    ],
    guideHeading: 'Guide de Pose & Raccordement Étape par Étape',
    guideSubheading: 'Adapté dynamiquement à la pente, l’azimut et l’ombrage saisis.',
    step1Title: '01. Calepinage, Crochets & Alignement des Rails',
    step1Body:
      'Repérez les chevrons, posez les crochets d’étanchéité et alignez les rails en gardant une marge de 30 cm par rapport aux rives du toit.',
    step2Title: '02. Câblage Chaînes DC, Mise à la Terre & Ombrage',
    step2Body:
      'Reliez les rails à la terre et cheminez les câbles + et - côte à côte sous gaine UV pour éviter les boucles inductives.',
    step3Title: '03. Onduleur, Batterie LiFePO4 & Coffrets de Protection',
    step3Body:
      'Installez l’onduleur dans un local ventilé hors gel, puis raccordez les coffrets DC/AC et le bus BMS de la batterie.',
    step4Title: '04. Pince Ampèremétrique & Mise en Service',
    step4Body:
      'Clipsez la pince tore sur la phase générale en sortie du disjoncteur d’abonné pour piloter l’autoconsommation et la charge batterie.',
    shadeMitigationCallout:
      'Ombrage partiel détecté : Ajoutez des micro-onduleurs ou optimiseurs pour isoler les panneaux ombragés.',
    dualMpptCallout:
      'Double orientation / grande puissance : Répartissez les panneaux sur 2 entrées MPPT indépendantes.',
    safetyNote:
      'Sécurité : Le travail en hauteur et le raccordement tableau doivent respecter la norme NF C 15-100 et être validés par un professionnel.',
    amazonKitCta: 'Voir compteurs et outils sur Amazon.es',
  },

  de: {
    navEquipment: 'Technik & Montage',
    sectionTitle: 'Empfohlene Hardware-Spezifikation & Montageanleitung',
    sectionSubtitle:
      'Automatisch auf Dachneigung, Ausrichtung, Verschattung, kWp und Speichergröße abgestimmte Stückliste.',
    specPanelsTitle: 'Photovoltaik-Module',
    specPanelsDetail: 'N-Type TOPCon Monokristallin',
    specRoofAreaLabel: 'Min. Dachfläche',
    specWeightLabel: 'Dachlast',
    specInverterTitle: 'Wechselrichter & MPPT-Auslegung',
    specPhaseSingle: '1-phasig 230V',
    specPhaseThree: '3-phasig 400V',
    topologies: {
      hybrid_micro_opt: 'Hybrid-WR + DC-Optimierer / Mikro-WR',
      hybrid_string: 'Hybrid-Stringwechselrichter',
      grid_micro_opt: 'Netz-WR + DC-Optimierer / Mikro-WR',
      grid_string: 'Netz-Stringwechselrichter',
    },
    specBatteryTitle: 'LiFePO4-Speichermodule',
    specBatteryNone: 'Ohne Speicher (0 kWh) — Hybrid-Wechselrichter für spätere Nachrüstung empfohlen.',
    specBatteryModulesLabel: 'Modulpaket',
    specBatteryPowerLabel: 'Lade-/Entladeleistung',
    specMountingTitle: 'Dach-Unterkonstruktion',
    mountings: {
      ballasted_tilt: {
        title: 'Aufständerung / Ballastsystem (15°–30°)',
        desc: 'Flachdächer (<12°) benötigen aufgeständerte Dreiecke für Ertrag und Selbstreinigung.',
      },
      coplanar_standard: {
        title: 'Dachparallele Aluschienen + Dachhaken',
        desc: 'Parallele Montage mit Edelstahl-Dachhaken oder Stehfalzklemmen.',
      },
      steep_reinforced: {
        title: 'Verstärkte Steildach-Schienen',
        desc: 'Steildächer (>45°) erfordern zusätzliche Sparrenanker.',
      },
    },
    specProtectionsTitle: 'DC/AC-Schutz, Verkabelung & Zähler',
    specProtectionsItems: [
      'DC-Überspannungsableiter (SPD Typ II 1000V DC) + DC-Trennschalter',
      'AC-Leitungsschutzschalter + FI Typ A/B 30mA + AC-SPD Typ II',
      '6 mm² Solarkabel UV-beständig (H1Z2Z2-K), MC4-Stecker & 16 mm² Erdung',
      'Bidirektionaler Smart-Meter mit Stromwandler (CT-Klemme)',
    ],
    guideHeading: 'Schritt-für-Schritt Montage- & Installationsleitfaden',
    guideSubheading: 'Dynamisch angepasst an Neigung, Ausrichtung und Verschattung.',
    step1Title: '01. Dachaufmaß, Sparrenanker & Schienenmontage',
    step1Body:
      'Sparren lokalisieren, Dachhaken spannungsfrei montieren und Aluschienen mit 30 cm Randabstand ausrichten.',
    step2Title: '02. String-Verkabelung, Potentialausgleich & Schatten',
    step2Body:
      'Unterkonstruktion an 16 mm² Potentialausgleich anschließen; Plus- und Minusleitung parallel im UV-Schutzrohr verlegen.',
    step3Title: '03. Wechselrichter, Speicher & Schutztechnik',
    step3Body:
      'Wechselrichter kühl und belüftet montieren, DC/AC-Schutzboxen und LiFePO4-BMS-Kommunikation anschließen.',
    step4Title: '04. Smart-Meter CT-Klemme & Inbetriebnahme',
    step4Body:
      'Stromwandler exakt am Netzanschlusspunkt hinter dem Zähler montieren (Pfeilrichtung beachten), damit Überschussladung präzise regelt.',
    shadeMitigationCallout:
      'Teilverschattung erkannt: Leistungsoptimierer oder Mikro-Wechselrichter für verschattete Module einsetzen.',
    dualMpptCallout:
      'Geteilte Ausrichtung / große Anlage: Strings auf 2 getrennte MPPT-Tracker aufteilen.',
    safetyNote:
      'Sicherheit: Arbeiten auf dem Dach und am Zählerschrank müssen nach VDE-Normen durch eine Elektrofachkraft abgenommen werden.',
    amazonKitCta: 'Messgeräte & Werkzeug auf Amazon.es ansehen',
  },

  pt: {
    navEquipment: 'Equipamento e Guia',
    sectionTitle: 'Especificações do Equipamento e Guia de Montagem',
    sectionSubtitle:
      'Lista de materiais e passos de instalação dimensionados automaticamente para o seu telhado, sombra, kWp e bateria.',
    specPanelsTitle: 'Módulos Fotovoltaicos',
    specPanelsDetail: 'Monocristalino N-Type TOPCon',
    specRoofAreaLabel: 'Área mín.',
    specWeightLabel: 'Carga no telhado',
    specInverterTitle: 'Inversor e Arquitetura MPPT',
    specPhaseSingle: 'Monofásico 230V',
    specPhaseThree: 'Trifásico 400V',
    topologies: {
      hybrid_micro_opt: 'Inversor Híbrido + Otimizadores / Microinversores',
      hybrid_string: 'Inversor Híbrido Bidirecional',
      grid_micro_opt: 'Inversor de Rede + Otimizadores / Microinversores',
      grid_string: 'Inversor de Rede String',
    },
    specBatteryTitle: 'Armazenamento LiFePO4',
    specBatteryNone: 'Sem bateria (0 kWh) — Escolha inversor híbrido se pretender ampliar no futuro.',
    specBatteryModulesLabel: 'Módulos',
    specBatteryPowerLabel: 'Potência',
    specMountingTitle: 'Estrutura de Fixação',
    mountings: {
      ballasted_tilt: {
        title: 'Estrutura Inclinada / Lastrada (15°–30°)',
        desc: 'Coberturas planas (<12°) exigem triângulos inclinados para melhor rendimento e limpeza.',
      },
      coplanar_standard: {
        title: 'Perfis Coplanares de Alumínio + Ganchos',
        desc: 'Montagem paralela à inclinação do telhado com ganchos inox sob telha.',
      },
      steep_reinforced: {
        title: 'Perfis Coplanares Reforçados',
        desc: 'Telhados >45° requerem fixações reforçadas contra vento.',
      },
    },
    specProtectionsTitle: 'Proteções DC/AC, Cablagem e Medição',
    specProtectionsItems: [
      'Descarregador de sobretensões DC (SPD Tipo II 1000V) + seccionador DC',
      'Disjuntor AC calibrado + diferencial 30mA Tipo A/B + SPD AC',
      'Cabo solar 6 mm² UV (H1Z2Z2-K), fichas MC4 e terra 16 mm²',
      'Medidor bidirecional Wi-Fi com pinça amperimétrica na entrada geral',
    ],
    guideHeading: 'Guia Passo a Passo de Montagem e Instalação',
    guideSubheading: 'Adaptado à inclinação, orientação e sombreamento escolhidos.',
    step1Title: '01. Levantamento do Telhado e Fixação de Perfis',
    step1Body:
      'Localize vigas, instale ganchos com vedação estanque e alinhe os perfis deixando 30 cm livres nas margens do telhado.',
    step2Title: '02. Cablagem DC, Ligação à Terra e Sombras',
    step2Body:
      'Ligue as calhas à terra e passe os cabos positivo e negativo de 6 mm² juntos em tubo UV até ao inversor.',
    step3Title: '03. Inversor, Bateria LiFePO4 e Quadro de Proteção',
    step3Body:
      'Monte o inversor em local ventilado e ligue os quadros DC/AC e o cabo BMS da bateria antes de energizar.',
    step4Title: '04. Pinça do Medidor Bidirecional e Arranque',
    step4Body:
      'Coloque a pinça na fase principal após o contador para gerir injeção zero e carga por excedentes solares.',
    shadeMitigationCallout:
      'Sombra parcial detetada: Utilize otimizadores DC ou microinversores nos painéis com sombra.',
    dualMpptCallout:
      'Orientação dupla / potência elevada: Divida os painéis por 2 entradas MPPT independentes.',
    safetyNote:
      'Segurança: Trabalhos em altura e ligação ao quadro elétrico devem ser executados e certificados por técnico habilitado.',
    amazonKitCta: 'Ver medidores e ferramentas na Amazon.es',
  },

  ar: {
    navEquipment: 'المعدات والتركيب',
    sectionTitle: 'مواصفات المعدات المطلوبة ودليل التركيب',
    sectionSubtitle: 'قائمة مواد هندسية وخطوات تركيب مخصصة لميل السقف والاتجاه والظل والقدرة.',
    specPanelsTitle: 'الألواح الشمسية',
    specPanelsDetail: 'أحادي البلورة N-Type TOPCon',
    specRoofAreaLabel: 'المساحة المطلوبة',
    specWeightLabel: 'وزن الألواح',
    specInverterTitle: 'العاكس ومتتبعات MPPT',
    specPhaseSingle: 'أحادي الطور 230V',
    specPhaseThree: 'ثلاثي الطور 400V',
    topologies: {
      hybrid_micro_opt: 'عاكس هجين + محسنات طاقة / عاكسات دقيقة',
      hybrid_string: 'عاكس هجين ثنائي الاتجاه',
      grid_micro_opt: 'عاكس متصل بالشبكة + محسنات طاقة',
      grid_string: 'عاكس متصل بالشبكة',
    },
    specBatteryTitle: 'بطارية تخزين LiFePO4',
    specBatteryNone: 'بدون بطارية (0 kWh) — يُنصح بعاكس هجين لإمكانية التوسعة مستقبلاً.',
    specBatteryModulesLabel: 'الوحدات',
    specBatteryPowerLabel: 'قدرة الشحن',
    specMountingTitle: 'هيكل تثبيت السقف',
    mountings: {
      ballasted_tilt: {
        title: 'هياكل مائلة / مثقلة للأسطح المستوية (15°–30°)',
        desc: 'الأسطح المستوية تحتاج زوايا مائلة لتحسين الإنتاج والتنظيف الذاتي.',
      },
      coplanar_standard: {
        title: 'قضبان ألمنيوم موازية للسقف',
        desc: 'تثبيت موازٍ لميل السقف باستخدام خطافات ستانلس ستيل.',
      },
      steep_reinforced: {
        title: 'قضبان مقواة للأسطح شديدة الانحدار',
        desc: 'الأسطح أكثر من 45° تتطلب نقاط تثبيت إضافية.',
      },
    },
    specProtectionsTitle: 'حماية DC/AC والكابلات والقياس',
    specProtectionsItems: [
      'حماية اندفاع التيار DC النوع II 1000V + قاطع عزل DC',
      'قاطع AC مناسب + قاطع تسرب أرضي 30mA + حماية AC',
      'كابل شمسي 6 مم² مقاوم للأشعة فوق البنفسجية وتأريض 16 مم²',
      'عداد ذكي ثنائي الاتجاه بمشبك تيار على الخط الرئيسي',
    ],
    guideHeading: 'دليل التركيب خطوة بخطوة',
    guideSubheading: 'مخصص حسب ميل السقف والاتجاه والظل المختار.',
    step1Title: '01. تخطيط السقف وتثبيت القواعد',
    step1Body: 'حدد نقاط التحميل وثبت القضبان مع ترك مسافة أمان 30 سم من حواف السقف.',
    step2Title: '02. توصيل الألواح والتأريض والظلال',
    step2Body: 'أرضِ جميع الهياكل المعدنية ومدد كابلات 6 مم² داخل مجارٍ محمية من الشمس.',
    step3Title: '03. تركيب العاكس والبطارية ولوحة الحماية',
    step3Body: 'ثبت العاكس في مكان مهوى بعيدًا عن الشمس المباشرة وصل بطارية LiFePO4 وكابل BMS.',
    step4Title: '04. تركيب مشبك العداد الذكي والتشغيل',
    step4Body: 'ثبت مشبك القياس على الخط الرئيسي بعد عداد الكهرباء لضبط التصدير وشحن البطارية.',
    shadeMitigationCallout: 'ظل جزئي: استخدم محسنات DC أو عاكسات دقيقة لتفادي هبوط إنتاج السلسلة.',
    dualMpptCallout: 'توجيه مزدوج: وزع الألواح على مدخلي MPPT مستقلين.',
    safetyNote: 'السلامة: يجب تنفيذ التوصيلات الكهربائية عبر فني مرخص ووفق اللوائح المحلية.',
    amazonKitCta: 'تصفح أجهزة القياس والأدوات على Amazon.es',
  },

  hi: {
    navEquipment: 'उपकरण व इंस्टॉलेशन',
    sectionTitle: 'अनुशंसित उपकरण विनिर्देश और इंस्टॉलेशन गाइड',
    sectionSubtitle: 'आपकी छत के झुकाव, दिशा, छाया, kWp और बैटरी के अनुसार सटीक सामग्री सूची।',
    specPanelsTitle: 'सोलर पैनल मॉड्यूल',
    specPanelsDetail: 'मोनोक्रिस्टलाइन N-Type TOPCon',
    specRoofAreaLabel: 'न्यूनतम क्षेत्रफल',
    specWeightLabel: 'छत भार',
    specInverterTitle: 'इन्वर्टर और MPPT डिज़ाइन',
    specPhaseSingle: 'सिंगल-फेज 230V',
    specPhaseThree: 'थ्री-फेज 400V',
    topologies: {
      hybrid_micro_opt: 'हाइब्रिड इन्वर्टर + DC ऑप्टिमाइज़र / माइक्रोइन्वर्टर',
      hybrid_string: 'हाइब्रिड स्ट्रिंग इन्वर्टर',
      grid_micro_opt: 'ऑन-ग्रिड इन्वर्टर + ऑप्टिमाइज़र',
      grid_string: 'ऑन-ग्रिड स्ट्रिंग इन्वर्टर',
    },
    specBatteryTitle: 'LiFePO4 बैटरी स्टोरेज',
    specBatteryNone: 'बिना बैटरी (0 kWh) — भविष्य के विस्तार के लिए हाइब्रिड-रेडी इन्वर्टर चुनें।',
    specBatteryModulesLabel: 'मॉड्यूल',
    specBatteryPowerLabel: 'क्षमता',
    specMountingTitle: 'छत माउंटिंग संरचना',
    mountings: {
      ballasted_tilt: {
        title: 'एलिवेटेड टिल्टेड रैक (15°–30°)',
        desc: 'समतल छत (<12°) पर बेहतर उत्पादन के लिए झुका हुआ एल्युमीनियम स्ट्रक्चर जरूरी है।',
      },
      coplanar_standard: {
        title: 'कोप्लैनर एल्युमीनियम रेल + हुक्स',
        desc: 'छत की ढलान के समानांतर मजबूत स्टेनलेस हुक माउंटिंग।',
      },
      steep_reinforced: {
        title: 'रीइन्फोर्स्ड स्टीप-पिच रेल',
        desc: '45° से अधिक ढलान के लिए अतिरिक्त एंकर क्लैंप।',
      },
    },
    specProtectionsTitle: 'DC/AC सुरक्षा, केबल और मीटरिंग',
    specProtectionsItems: [
      'DC सर्ज प्रोटेक्शन (SPD टाइप II 1000V) + DC आइसोलेटर स्विच',
      'AC MCB ब्रेकर + 30mA RCD + AC SPD टाइप II',
      '6 mm² UV-प्रतिरोधी सोलर केबल (H1Z2Z2-K) और 16 mm² अर्थिंग',
      'मुख्य लाइन पर CT क्लैंप के साथ Wi-Fi बायडायरेक्शनल मीटर',
    ],
    guideHeading: 'चरण-दर-चरण माउंटिंग और इंस्टॉलेशन गाइड',
    guideSubheading: 'आपकी छत के कोण, दिशा और छाया के अनुसार अनुकूलित।',
    step1Title: '01. छत लेआउट, एंकर और रेल लेवलिंग',
    step1Body: 'मजबूत बीम चुनें, वाटरप्रूफ एंकर लगाएं और छत के किनारों से 30 सेमी जगह छोड़कर रेल कसें।',
    step2Title: '02. सोलर स्ट्रिंग वायरिंग, अर्थिंग और छाया प्रबंधन',
    step2Body: 'सभी रेल को अर्थिंग से जोड़ें और 6 mm² सोलर केबल को UV कंड्यूट में साथ ले जाएं।',
    step3Title: '03. इन्वर्टर, LiFePO4 बैटरी और सुरक्षा बॉक्स',
    step3Body: 'इन्वर्टर को छायादार व हवादार दीवार पर लगाएं और DC/AC सुरक्षा व बैटरी BMS जोड़ें।',
    step4Title: '04. स्मार्ट मीटर CT क्लैंप और कमिशनिंग',
    step4Body: 'मीटर के बाद मुख्य फेज वायर पर CT क्लैंप सही दिशा में लगाएं ताकि अतिरिक्त बिजली सटीक नियंत्रित हो।',
    shadeMitigationCallout: 'आंशिक छाया: प्रभावित पैनलों पर DC ऑप्टिमाइज़र या माइक्रोइन्वर्टर लगाएं।',
    dualMpptCallout: 'विभाजित दिशा: पैनलों को 2 अलग-अलग MPPT इनपुट में बांटें।',
    safetyNote: 'सुरक्षा: ऊंचाई पर कार्य और मुख्य पैनल कनेक्शन लाइसेंस प्राप्त इलेक्ट्रीशियन द्वारा ही कराएं।',
    amazonKitCta: 'Amazon.es पर मीटर व टूल देखें',
  },

  ru: {
    navEquipment: 'Оборудование и монтаж',
    sectionTitle: 'Спецификация оборудования и руководство по монтажу',
    sectionSubtitle: 'Подбор комплектующих и инструкция по установке под ваш наклон крыши, ориентацию, тень, кВт и АКБ.',
    specPanelsTitle: 'Солнечные модули',
    specPanelsDetail: 'Монокристалл N-Type TOPCon',
    specRoofAreaLabel: 'Мин. площадь',
    specWeightLabel: 'Нагрузка на крышу',
    specInverterTitle: 'Инвертор и MPPT-архитектура',
    specPhaseSingle: '1-фазный 230В',
    specPhaseThree: '3-фазный 400В',
    topologies: {
      hybrid_micro_opt: 'Гибридный инвертор + DC-оптимизаторы / микроинверторы',
      hybrid_string: 'Гибридный сетевой инвертор',
      grid_micro_opt: 'Сетевой инвертор + оптимизаторы',
      grid_string: 'Сетевой стринговый инвертор',
    },
    specBatteryTitle: 'Накопитель LiFePO4',
    specBatteryNone: 'Без АКБ (0 кВт·ч) — выберите гибридный инвертор для будущего расширения.',
    specBatteryModulesLabel: 'Модули',
    specBatteryPowerLabel: 'Мощность',
    specMountingTitle: 'Крепежная система крыши',
    mountings: {
      ballasted_tilt: {
        title: 'Наклонные / балластные треугольники (15°–30°)',
        desc: 'Плоским крышам (<12°) нужна подставка для выработки и самоочистки.',
      },
      coplanar_standard: {
        title: 'Компланарный алюминиевый профиль + крюки',
        desc: 'Параллельный монтаж по скату на кровельные крюки из нержавеющей стали.',
      },
      steep_reinforced: {
        title: 'Усиленный профиль для крутых скатов',
        desc: 'Скаты >45° требуют дополнительных стропильных креплений.',
      },
    },
    specProtectionsTitle: 'Защита DC/AC, кабель и учет',
    specProtectionsItems: [
      'УЗИП DC (SPD Тип II 1000В) + выключатель нагрузки DC',
      'Автомат AC + УЗО 30мА Тип A/B + УЗИП AC Тип II',
      'Солнечный кабель 6 мм² (H1Z2Z2-K), разъемы MC4 и заземление 16 мм²',
      'Двунаправленный Wi-Fi счетчик с токовым трансформатором (CT)',
    ],
    guideHeading: 'Пошаговая инструкция по монтажу и запуску',
    guideSubheading: 'Адаптирована под угол наклона, азимут и затенение вашей крыши.',
    step1Title: '01. Разметка крыши, крюки и выравнивание направляющих',
    step1Body: 'Закрепите кронштейны на стропилах и выровняйте профиль с отступом не менее 30 см от краев кровли.',
    step2Title: '02. Стринги DC, заземление и учет затенения',
    step2Body: 'Заземлите профиль, проложите кабели + и - 6 мм² рядом в УФ-стойкой гофре.',
    step3Title: '03. Инвертор, АКБ LiFePO4 и щиты защиты',
    step3Body: 'Разместите инвертор в сухом проветриваемом месте, подключите щиты DC/AC и шину BMS батареи.',
    step4Title: '04. Датчик тока CT и ввод в эксплуатацию',
    step4Body: 'Установите токовый трансформатор на вводную фазу после счетчика для точного управления зарядом АКБ.',
    shadeMitigationCallout: 'Частичное затенение: используйте оптимизаторы DC или микроинверторы на затененных панелях.',
    dualMpptCallout: 'Разные скаты: разделите панели на 2 независимых MPPT-трекера.',
    safetyNote: 'Безопасность: высотные работы и подключение к электрощиту должен проверять сертифицированный электрик.',
    amazonKitCta: 'Искать счетчики и инструмент на Amazon.es',
  },

  zh: {
    navEquipment: '设备清单与安装',
    sectionTitle: '定制设备规格清单与安装指南',
    sectionSubtitle: '根据您的屋顶倾角、朝向、遮阴、装机功率和电池容量自动匹配硬件选型与施工步骤。',
    specPanelsTitle: '光伏组件选型',
    specPanelsDetail: 'N型 TOPCon 单晶硅组件',
    specRoofAreaLabel: '最小屋顶面积',
    specWeightLabel: '屋顶荷载',
    specInverterTitle: '逆变器与 MPPT 架构',
    specPhaseSingle: '单相 230V',
    specPhaseThree: '三相 400V',
    topologies: {
      hybrid_micro_opt: '储能混合逆变器 + DC优化器 / 微型逆变器',
      hybrid_string: '储能混合双向组串逆变器',
      grid_micro_opt: '并网逆变器 + 优化器 / 微逆',
      grid_string: '并网组串式逆变器',
    },
    specBatteryTitle: '磷酸铁锂 (LiFePO4) 储能',
    specBatteryNone: '无电池方案 (0 kWh) — 如计划日后加装电池，建议选用混合型逆变器。',
    specBatteryModulesLabel: '模块化电池组',
    specBatteryPowerLabel: '充放电功率',
    specMountingTitle: '屋顶支架结构',
    mountings: {
      ballasted_tilt: {
        title: '配重 / 倾角三角支架 (15°–30°)',
        desc: '平屋顶 (<12°) 需使用倾角支架以提升发电效率并利于雨水自清洁。',
      },
      coplanar_standard: {
        title: '顺坡铝合金导轨 + 不锈钢挂钩',
        desc: '贴合屋面坡度平行安装，配合防水瓦钩或彩钢瓦夹具。',
      },
      steep_reinforced: {
        title: '大坡度加固顺坡导轨',
        desc: '陡坡屋顶 (>45°) 需加密檩条锚固点并加装防滑夹具。',
      },
    },
    specProtectionsTitle: '交直流防雷保护、线缆与计量',
    specProtectionsItems: [
      '直流二级防雷器 (SPD 1000V DC) + 直流隔离开关',
      '交流断路器 + 30mA 漏电保护 + 交流二级防雷',
      '6 mm² 抗紫外线光伏专用线 (H1Z2Z2-K)、MC4接头与 16 mm² 接地线',
      '主入户线配开口式 CT 互感器的双向 Wi-Fi 智能电表',
    ],
    guideHeading: '分步安装与接线施工指南',
    guideSubheading: '已根据您的屋顶倾角、朝向和遮阴条件动态调整。',
    step1Title: '01. 屋面勘测、挂钩锚固与导轨调平',
    step1Body: '定位屋顶主梁或结构层，做好防水密封并调平铝合金导轨，四周距离屋檐至少保留 30 厘米抗风安全边距。',
    step2Title: '02. 组串接线、等电位接地与遮阴处理',
    step2Body: '所有金属支架可靠接地；6 mm² 正负极直流线并行穿入抗 UV 保护管，避免感生环路并控制开路电压留足余量。',
    step3Title: '03. 逆变器、LiFePO4 电池与防雷配电箱',
    step3Body: '将逆变器安装在通风阴凉的非燃墙面，依次完成交直流开关保护与电池 BMS 通讯线连接后再合闸。',
    step4Title: '04. 智能电表 CT 互感器卡接与并网调试',
    step4Body: '将 CT 互感器卡在入户电表后方的总火线上（注意箭头方向），确保余电防逆流及电池按真实富余光伏充电。',
    shadeMitigationCallout: '检测到局部遮阴：建议在受遮挡组件加装 DC 优化器或改用微型逆变器，防止热斑与短板效应。',
    dualMpptCallout: '多朝向 / 大容量阵列：请将组件分接至 2 路独立 MPPT 输入（如东向接 MPPT1、西向接 MPPT2）。',
    safetyNote: '安全提示：高空屋面作业及强电并网接入须符合当地电气规范，并由持证电工验收调试。',
    amazonKitCta: '在 Amazon.es 查看电表与安装工具',
  },

  ja: {
    navEquipment: '機器構成・施工',
    sectionTitle: '推奨機器スペック＆設置・施工ガイド',
    sectionSubtitle: '屋根の勾配・方位・影・パネル容量・蓄電池に合わせて必要部材と設置手順を自動算出します。',
    specPanelsTitle: '太陽光パネル仕様',
    specPanelsDetail: 'N型 TOPCon 単結晶モジュール',
    specRoofAreaLabel: '必要設置面積',
    specWeightLabel: '屋根荷重',
    specInverterTitle: 'パワーコンディショナ & MPPT',
    specPhaseSingle: '単相 200V/230V',
    specPhaseThree: '三相 400V',
    topologies: {
      hybrid_micro_opt: 'ハイブリッドPCS + DCオプティマイザ / マイクロインバータ',
      hybrid_string: 'ハイブリッド双方向パワーコンディショナ',
      grid_micro_opt: '系統連系PCS + オプティマイザ',
      grid_string: '系統連系ストリングPCS',
    },
    specBatteryTitle: 'LiFePO4 蓄電池構成',
    specBatteryNone: '蓄電池なし (0 kWh) — 将来増設する場合はハイブリッド対応PCSをご検討ください。',
    specBatteryModulesLabel: 'モジュール構成',
    specBatteryPowerLabel: '入出力定格',
    specMountingTitle: '屋根架台・取付金具',
    mountings: {
      ballasted_tilt: {
        title: '傾斜架台 / 陸屋根ベース (15°–30°)',
        desc: '12°未満の陸屋根では発電効率と雨水洗浄のため角度付き架台が必要です。',
      },
      coplanar_standard: {
        title: '屋根平行アルミ架台 + スレート/瓦アンカー',
        desc: '屋根勾配に沿って防水金具とアルミレールで確実に固定します。',
      },
      steep_reinforced: {
        title: '急勾配用 補強平行レール',
        desc: '45°超の屋根では垂木への補強アンカーと滑り止めクランプが必要です。',
      },
    },
    specProtectionsTitle: '保護機器・配線・スマート計測',
    specProtectionsItems: [
      'DC避雷器 (SPD Type II) ＋ 直流開閉器（アイソレータ）',
      'ACブレーカー ＋ 漏電遮断器 (30mA) ＋ AC SPD',
      '耐候性6 mm²ソーラーケーブル (MC4コネクタ) ＆ 接地線',
      '主幹ライン用 CTクランプ付き双方向 Wi-Fi 電力計',
    ],
    guideHeading: 'ステップ別 設置・配線ガイド',
    guideSubheading: '設定された屋根傾斜・方位・影条件に合わせて最適化されています。',
    step1Title: '01. 屋根割付・アンカー固定・架台水平調整',
    step1Body: '垂木位置を確認し防水処理を施して金具を固定。強風対策のため屋根端から30cm以上の離隔を確保します。',
    step2Title: '02. ストリング配線・接地工事・影対策',
    step2Body: '架台を確実に接地し、6 mm²のプラス・マイナス配線を耐候性電線管に並走させて誘導雷リスクを抑えます。',
    step3Title: '03. パワコン・LiFePO4蓄電池・保護ボックス接続',
    step3Body: '直射日光を避けた換気の良い壁面にパワコンを設置し、DC/AC保護器と蓄電池BMS通信線を接続します。',
    step4Title: '04. 電力計CTクランプ取付と試運転',
    step4Body: '契約メーター直後の主幹電線にCTクランプを矢印向きに装着し、余剰電力による蓄電と逆潮流制御を確認します。',
    shadeMitigationCallout: '部分的な影を検出：影の影響を受けるパネルにはDCオプティマイザまたはマイクロインバータの採用を推奨します。',
    dualMpptCallout: '複数方位・大容量構成：ストリングを2系統の独立MPPTに分けて接続してください。',
    safetyNote: '安全上の注意：高所作業および分電盤への連系工事は電気工事士等の有資格者が法令に従って実施してください。',
    amazonKitCta: 'Amazon.esで電力計・工具を探す',
  },
};
