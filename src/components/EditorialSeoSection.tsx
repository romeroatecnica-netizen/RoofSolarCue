import React, { useState } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import { SupportedLang } from '../config/site';
import { TranslationBundle } from '../lib/i18nTypes';

interface EditorialSeoSectionProps {
  t: TranslationBundle;
  lang: SupportedLang;
}

const WORKED_EXAMPLES_COPY: Record<
  SupportedLang,
  {
    howToTitle: string;
    howToIntro: string;
    steps: { title: string; detail: string }[];
    examplesTitle: string;
    examples: { title: string; summary: string }[];
  }
> = {
  en: {
    howToTitle: 'How to Use RoofSolarCue Step by Step',
    howToIntro:
      'RoofSolarCue solves a common problem for homeowners considering solar panels: installer brochures often assume 100% ideal South-facing roofs and optimistic electricity savings. By modeling roof pitch, compass orientation, partial shading, and real battery round-trip losses locally, you get an unbiased baseline before signing any contract.',
    steps: [
      {
        title: '1. Enter Your Real Monthly Consumption & Array Size',
        detail:
          'Check your utility bill for average monthly kWh (for example 450 kWh/month) and test 3.2 kWp to 8.0 kWp rooftop arrays. Watch how direct daytime self-consumption saturates once midday generation exceeds typical daytime household appliances.',
      },
      {
        title: '2. Adjust Roof Tilt, Orientation & Partial Shading',
        detail:
          'Select your roof slope in degrees (0° flat to 60° steep), compass azimuth (South, SE/SW, East/West, or North/Mixed), and shading caused by chimneys or nearby trees. The RoofSolarCueSvg diagram updates roof geometry and energy flows instantly.',
      },
      {
        title: '3. Compare With Battery vs. Without Battery & Share',
        detail:
          'Inspect the side-by-side table and 25-year cumulative net cashflow curve to see the exact payback period of the solar array alone versus adding a 5–10 kWh LiFePO4 battery, then share the #c= link via WhatsApp or print a clean A4 summary.',
      },
    ],
    examplesTitle: 'Practical Worked Examples (450 kWh/month Household)',
    examples: [
      {
        title: 'Example A: 4.8 kWp South Roof (30°) + 5 kWh Battery at 0.24 €/kWh Grid / 0.08 € Export',
        summary:
          'Generates roughly 6,960 kWh/year. Direct daytime use covers ~2,150 kWh and the 5 kWh battery shifts another ~1,460 kWh into evening hours, reaching ~67% grid independence. Annual savings reach ~1,134 €/year with realistic payback in ~6.9 years.',
      },
      {
        title: 'Example B: Same 4.8 kWp Roof Without Battery (Solar-Only Baseline)',
        summary:
          'With an upfront cost reduced by 2,400 € (5,400 € total), direct self-consumption covers ~40% of home demand and exports ~4,810 kWh at 0.08 €/kWh. Year-1 savings are ~901 €/year, paying back in ~6.0 years—helpful when comparing whether storage fits your tariff spread.',
      },
    ],
  },
  es: {
    howToTitle: 'Cómo utilizar RoofSolarCue paso a paso',
    howToIntro:
      'RoofSolarCue resuelve el problema habitual al pedir presupuestos de placas solares: muchas ofertas comerciales asumen tejados ideales sin sombras y sobreestiman el autoconsumo directo. Al calcular localmente inclinación, orientación, pérdidas por sombra, eficiencia real de batería LiFePO4 y compensación de excedentes, obtienes cifras verificables antes de contratar.',
    steps: [
      {
        title: '1. Introduce tu consumo mensual real y potencia fotovoltaica',
        detail:
          'Consulta en tu factura eléctrica tu media mensual en kWh (por ejemplo 450 kWh/mes) y prueba potencias entre 3,2 kWp y 8,0 kWp para comprobar cuánta energía se aprovecha directamente durante el día.',
      },
      {
        title: '2. Ajusta inclinación, orientación del tejado y sombras parciales',
        detail:
          'Indica los grados de pendiente de tu cubierta (de 0° a 60°), su orientación (Sur, SE/SO, Este/Oeste o Norte/Mixta) y el nivel de sombra por chimeneas o árboles. El esquema RoofSolarCueSvg actualiza la geometría y los flujos energéticos al instante.',
      },
      {
        title: '3. Evalúa Con Batería frente a Sin Batería y comparte el cálculo',
        detail:
          'Revisa la tabla comparativa y la curva de flujo de caja a 25 años para separar la amortización de los paneles frente al coste incremental de la batería, y comparte tu enlace #c= por WhatsApp o imprime el informe en papel.',
      },
    ],
    examplesTitle: 'Ejemplos prácticos de cálculo (Vivienda de 450 kWh/mes)',
    examples: [
      {
        title: 'Ejemplo A: Tejado Sur 30° con 4,8 kWp + Batería 5 kWh (Red 0,24 €/kWh · Excedente 0,08 €)',
        summary:
          'Genera unos 6.960 kWh anuales. El autoconsumo directo cubre ~2.150 kWh y la batería desplaza ~1.460 kWh a la noche, logrando un ~67 % de independencia de red y ~1.134 €/año de ahorro con amortización realista en ~6,9 años.',
      },
      {
        title: 'Ejemplo B: Misma instalación de 4,8 kWp Sin Batería (Línea base)',
        summary:
          'Con una inversión reducida en 2.400 € (5.400 € netos), la autosuficiencia ronda el ~40 % y se vierten ~4.810 kWh a 0,08 €/kWh. El ahorro del primer año alcanza ~901 €/año con retorno en ~6,0 años, permitiendo decidir con datos si añadir almacenamiento.',
      },
    ],
  },
  fr: {
    howToTitle: 'Comment utiliser RoofSolarCue étape par étape',
    howToIntro:
      'RoofSolarCue évite les estimations trop optimistes en intégrant la pente du toit, l’azimut, l’ombrage partiel et le rendement réel d’une batterie LiFePO4 directement dans votre navigateur.',
    steps: [
      {
        title: '1. Saisissez votre consommation mensuelle et la puissance crête',
        detail:
          'Indiquez vos kWh mensuels moyens (ex. 450 kWh/mois) et testez une installation de 3,2 à 8,0 kWc.',
      },
      {
        title: '2. Réglez l’inclinaison, l’orientation et l’ombrage',
        detail:
          'Choisissez la pente en degrés, l’orientation Sud ou Est/Ouest et le niveau d’ombre pour actualiser le schéma RoofSolarCueSvg.',
      },
      {
        title: '3. Comparez Avec vs Sans Batterie et partagez',
        detail:
          'Analysez le tableau comparatif sur 25 ans, puis partagez le lien #c= sur WhatsApp ou imprimez le rapport.',
      },
    ],
    examplesTitle: 'Exemples pratiques (Foyer 450 kWh/mois)',
    examples: [
      {
        title: 'Exemple A : 4,8 kWc Sud (30°) + Batterie 5 kWh',
        summary:
          'Production d’environ 6 960 kWh/an, autonomie proche de 67 % et amortissement réaliste autour de 6,9 ans.',
      },
      {
        title: 'Exemple B : 4,8 kWc Sans Batterie',
        summary:
          'Investissement initial allégé (5 400 €), autoconsommation directe de 40 % et retour sur investissement en ~6,0 ans.',
      },
    ],
  },
  de: {
    howToTitle: 'Schritt-für-Schritt-Anleitung für RoofSolarCue',
    howToIntro:
      'RoofSolarCue berechnet Dachneigung, Ausrichtung, Verschattung und Speicherverluste realistisch im Browser, um Verkaufsangebote objektiv zu prüfen.',
    steps: [
      {
        title: '1. Monatsverbrauch & PV-Leistung eingeben',
        detail: 'Tragen Sie Ihren durchschnittlichen kWh-Bedarf und die gewünschte kWp-Größe ein.',
      },
      {
        title: '2. Dachneigung, Azimut & Schatten anpassen',
        detail: 'Stellen Sie Neigung (0°–60°), Ausrichtung und Verschattung direkt im SVG-Schema ein.',
      },
      {
        title: '3. Mit/Ohne Speicher vergleichen & per WhatsApp teilen',
        detail: 'Prüfen Sie die 25-Jahre-Cashflow-Kurve und teilen Sie den Zustand über #c=.',
      },
    ],
    examplesTitle: 'Praxisbeispiele (450 kWh/Monat Haushalt)',
    examples: [
      {
        title: 'Beispiel A: 4,8 kWp Süddach (30°) + 5 kWh Speicher',
        summary: 'Ca. 6.960 kWh/Jahr Ertrag, ~67 % Autarkiegrad und realistische Amortisation in ~6,9 Jahren.',
      },
      {
        title: 'Beispiel B: 4,8 kWp ohne Speicher',
        summary: 'Geringere Investition (5.400 €), ~40 % Autarkie und Amortisation in ~6,0 Jahren.',
      },
    ],
  },
  pt: {
    howToTitle: 'Como utilizar o RoofSolarCue passo a passo',
    howToIntro:
      'O RoofSolarCue modela inclinação, orientação, sombras e perdas reais de bateria no navegador para validar orçamentos solares sem surpresas.',
    steps: [
      {
        title: '1. Insira o consumo mensal e a potência solar',
        detail: 'Indique os kWh mensais da fatura e teste potências entre 3,2 kWp e 8,0 kWp.',
      },
      {
        title: '2. Ajuste inclinação, orientação e sombreamento',
        detail: 'Veja o esquema RoofSolarCueSvg atualizar fluxos e rendimento em tempo real.',
      },
      {
        title: '3. Compare Com e Sem Bateria e partilhe',
        detail: 'Analise a curva de 25 anos e partilhe por WhatsApp via link #c=.',
      },
    ],
    examplesTitle: 'Exemplos práticos (Habitação 450 kWh/mês)',
    examples: [
      {
        title: 'Exemplo A: 4,8 kWp Sul (30°) + Bateria 5 kWh',
        summary: 'Geração de ~6.960 kWh/ano, ~67 % de autonomia e retorno estimado em ~6,9 anos.',
      },
      {
        title: 'Exemplo B: 4,8 kWp Sem Bateria',
        summary: 'Investimento menor (5.400 €), ~40 % de autossuficiência e retorno em ~6,0 anos.',
      },
    ],
  },
  ar: {
    howToTitle: 'كيفية استخدام RoofSolarCue خطوة بخطوة',
    howToIntro:
      'يحسب RoofSolarCue زاوية الميل والاتجاه والظل وكفاءة البطارية بدقة محليًا في متصفحك قبل توقيع أي عقد تركيب.',
    steps: [
      {
        title: '1. أدخل الاستهلاك الشهري وقدرة الألواح',
        detail: 'أدخل متوسط استهلاكك الشهري بالكيلوواط ساعة واختر قدرة النظام.',
      },
      {
        title: '2. اضبط ميل السقف والاتجاه والظل',
        detail: 'شاهد مخطط RoofSolarCueSvg يتحدث لحظيًا مع تدفقات الطاقة.',
      },
      {
        title: '3. قارن مع البطارية وبدونها وشارك النتيجة',
        detail: 'راجع منحنى 25 سنة وشارك الرابط #c= عبر واتساب.',
      },
    ],
    examplesTitle: 'أمثلة عملية (منزل يستهلك 450 kWh/شهر)',
    examples: [
      {
        title: 'مثال أ: 4.8 kWp باتجاه الجنوب + بطارية 5 kWh',
        summary: 'ينتج قرابة 6,960 kWh سنويًا باكتفاء ذاتي ~67% واسترداد في ~6.9 سنوات.',
      },
      {
        title: 'مثال ب: نفس النظام بدون بطارية',
        summary: 'استثمار أولي أقل واسترداد خلال ~6.0 سنوات.',
      },
    ],
  },
  hi: {
    howToTitle: 'RoofSolarCue का चरण-दर-चरण उपयोग कैसे करें',
    howToIntro:
      'RoofSolarCue ब्राउज़र में स्थानीय रूप से छत के झुकाव, दिशा, छाया और बैटरी दक्षता की गणना करके सटीक पेबैक अवधि दिखाता है।',
    steps: [
      {
        title: '1. मासिक खपत और सोलर क्षमता दर्ज करें',
        detail: 'अपने बिजली बिल के औसत kWh और पैनल क्षमता (kWp) चुनें।',
      },
      {
        title: '2. छत का झुकाव, दिशा और छाया सेट करें',
        detail: 'RoofSolarCueSvg आरेख तुरंत ऊर्जा प्रवाह और नुकसान दिखाता है।',
      },
      {
        title: '3. बैटरी सहित और बिना बैटरी तुलना करें',
        detail: '25-वर्ष नकद प्रवाह देखें और WhatsApp पर शेयर करें।',
      },
    ],
    examplesTitle: 'व्यावहारिक उदाहरण (450 kWh/माह घर)',
    examples: [
      {
        title: 'उदाहरण A: 4.8 kWp दक्षिण छत + 5 kWh बैटरी',
        summary: 'लगभग 6,960 kWh/वर्ष उत्पादन, ~67% ग्रिड स्वतंत्रता और ~6.9 वर्ष पेबैक।',
      },
      {
        title: 'उदाहरण B: 4.8 kWp बिना बैटरी',
        summary: 'कम निवेश (5,400 €) और ~6.0 वर्ष में पेबैक।',
      },
    ],
  },
  ru: {
    howToTitle: 'Пошаговое руководство по RoofSolarCue',
    howToIntro:
      'RoofSolarCue локально моделирует угол наклона крыши, азимут, частичное затенение и КПД батареи для честной оценки окупаемости.',
    steps: [
      {
        title: '1. Укажите месячное потребление и мощность СЭС',
        detail: 'Введите средний расход в кВт·ч и подберите мощность панелей.',
      },
      {
        title: '2. Настройте наклон, ориентацию и затенение',
        detail: 'Схема RoofSolarCueSvg мгновенно обновит геометрию и потоки энергии.',
      },
      {
        title: '3. Сравните с АКБ и без АКБ и поделитесь',
        detail: 'Изучите кривую окупаемости за 25 лет и отправьте ссылку #c= в WhatsApp.',
      },
    ],
    examplesTitle: 'Практические примеры (Дом 450 кВт·ч/мес)',
    examples: [
      {
        title: 'Пример A: 4.8 кВт Юг (30°) + АКБ 5 кВт·ч',
        summary: 'Выработка ~6 960 кВт·ч/год, автономия ~67% и окупаемость ~6.9 лет.',
      },
      {
        title: 'Пример B: 4.8 кВт без батареи',
        summary: 'Меньшие вложения (5 400 €), автономия ~40% и возврат за ~6.0 лет.',
      },
    ],
  },
  zh: {
    howToTitle: 'RoofSolarCue 分步使用指南',
    howToIntro:
      'RoofSolarCue 在浏览器本地结合屋顶倾角、朝向、遮阴和电池充放电效率进行确定性建模，帮助您在签约前核实真实回本周期。',
    steps: [
      {
        title: '1. 输入月均用电量与装机功率',
        detail: '对照电费账单填写月均 kWh，并测试不同 kWp 装机规模的白天直用比例。',
      },
      {
        title: '2. 调整屋顶倾角、方位与局部遮阴',
        detail: 'RoofSolarCueSvg 示意图会实时反映坡度、朝向与阴影对年发电量的影响。',
      },
      {
        title: '3. 对比含电池与纯光伏方案并分享',
        detail: '查看25年累计净现金流曲线，通过 WhatsApp 分享 #c= 链接或打印报告。',
      },
    ],
    examplesTitle: '实战测算示例（月用电 450 kWh 家庭）',
    examples: [
      {
        title: '示例 A：正南 30° 屋顶 4.8 kWp + 5 kWh 电池',
        summary: '年发电约 6,960 kWh，电网独立率约 67%，首年节省约 1,134 €，约 6.9 年回本。',
      },
      {
        title: '示例 B：同规格 4.8 kWp 无电池基线方案',
        summary: '初始投资减少 2,400 €，自给率约 40%，约 6.0 年回本，便于对比储能性价比。',
      },
    ],
  },
  ja: {
    howToTitle: 'RoofSolarCue ステップ別使い方ガイド',
    howToIntro:
      'RoofSolarCueは屋根勾配・方位・影・蓄電池損失をブラウザ内で計算し、業者の見積もりを客観的に検証できるツールです。',
    steps: [
      {
        title: '1. 月間消費電力と太陽光容量を入力',
        detail: '電気料金明細の月間kWhとパネル容量(kWp)を設定します。',
      },
      {
        title: '2. 屋根勾配・方位・影を調整',
        detail: 'RoofSolarCueSvg図解が屋根角度と電力フローを即座に反映します。',
      },
      {
        title: '3. 蓄電池あり・なしを比較して共有',
        detail: '25年キャッシュフローを確認し、#c=リンクをWhatsAppで共有または印刷します。',
      },
    ],
    examplesTitle: '試算例（月450 kWhの一般家庭）',
    examples: [
      {
        title: '例A：南向き30° 4.8 kWp + 蓄電池 5 kWh',
        summary: '年間発電約6,960 kWh、自給率約67%、実質回収約6.9年。',
      },
      {
        title: '例B：4.8 kWp 蓄電池なしベースライン',
        summary: '初期費用を抑えつつ自給率約40%、回収約6.0年。',
      },
    ],
  },
};

export const EditorialSeoSection: React.FC<EditorialSeoSectionProps> = ({ t, lang }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const extra = WORKED_EXAMPLES_COPY[lang];

  return (
    <section
      id="guide"
      aria-labelledby="seo-guide-heading"
      className="no-print mt-10 space-y-8"
    >
      {/* How-To & Practical Worked Examples (Always visible in initial DOM) */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-7 space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
            {extra.howToTitle}
          </h2>
          <p className="text-sm text-[#334155] mt-2 leading-relaxed max-w-4xl">
            {extra.howToIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2 border-t border-[#E2E8F0]">
          {extra.steps.map((step, idx) => (
            <div key={idx} className="pt-2">
              <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] mt-1.5 leading-relaxed">
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-[#E2E8F0]">
          <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mb-3">
            {extra.examplesTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extra.examples.map((ex, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"
              >
                <h4 className="text-sm font-bold text-[#1E40AF]">{ex.title}</h4>
                <p className="text-xs sm:text-sm text-[#334155] mt-1.5 leading-relaxed">
                  {ex.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Practical Engineering Guide */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-7">
        <h2
          id="seo-guide-heading"
          className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight"
        >
          {t.guideTitle}
        </h2>
        <p className="text-sm text-[#475569] mt-1">{t.guideSubtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {t.guideArticles.map((article, idx) => (
            <article key={idx} className="border-t border-[#E2E8F0] pt-4">
              <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                {article.title}
              </h3>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                {article.body}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Collapsible FAQ Accordion (Interactive + accessible) */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-7">
        <h2 className="text-xl font-bold text-[#0F172A] tracking-tight mb-4">
          {t.faqTitle}
        </h2>
        <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
          {t.faqItems.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 py-3.5 text-start text-sm sm:text-base font-semibold text-[#0F172A] hover:text-[#1E40AF] transition-colors cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#475569] transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <p
                  className={`pb-4 text-sm text-[#475569] leading-relaxed max-w-3xl ${
                    isOpen ? 'block' : 'sr-only'
                  }`}
                >
                  {item.a}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mandatory Transparent Disclaimer */}
      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 sm:p-5 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h3 className="text-sm font-bold text-[#0F172A]">{t.disclaimerTitle}</h3>
          <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
            {t.disclaimerText}
          </p>
        </div>
      </div>
    </section>
  );
};
