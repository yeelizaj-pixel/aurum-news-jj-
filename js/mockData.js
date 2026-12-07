const buildHeadlinePhoto = (headline, tag, bgA, bgB, accentColor) => {
  const words = String(headline || 'AURUM NEWS').trim().split(/\s+/);
  const lines = [];
  let current = '';

  for (const w of words) {
    if ((current + ' ' + w).trim().length > 28) {
      if (current) lines.push(current.trim());
      current = w;
    } else {
      current = `${current} ${w}`.trim();
    }
    if (lines.length === 2) break;
  }
  if (current && lines.length < 3) lines.push(current.trim());

  const line1 = lines[0] || 'AURUM NEWS';
  const line2 = lines[1] || '';
  const line3 = lines[2] || '';

  const esc = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
    <defs>
      <linearGradient id="photoBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bgA}" />
        <stop offset="100%" stop-color="${bgB}" />
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#photoBg)" />
    <circle cx="670" cy="95" r="130" fill="${accentColor}" fill-opacity="0.14" />
    <circle cx="120" cy="430" r="160" fill="#FFFFFF" fill-opacity="0.05" />
    <rect x="34" y="34" width="732" height="432" rx="20" fill="rgba(9,13,22,0.48)" stroke="${accentColor}" stroke-opacity="0.7" stroke-width="2" />
    <rect x="64" y="68" width="210" height="32" rx="8" fill="${accentColor}" />
    <text x="169" y="89" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#090D16">${esc(String(tag || 'EDITORIAL').toUpperCase())}</text>
    <text x="64" y="185" font-family="Georgia, serif" font-size="32" font-weight="700" fill="#FFFFFF">${esc(line1)}</text>
    ${line2 ? `<text x="64" y="230" font-family="Georgia, serif" font-size="32" font-weight="700" fill="#FFFFFF">${esc(line2)}</text>` : ''}
    ${line3 ? `<text x="64" y="275" font-family="Georgia, serif" font-size="32" font-weight="700" fill="#F8FAFC">${esc(line3)}</text>` : ''}
    <line x1="64" y1="340" x2="736" y2="340" stroke="${accentColor}" stroke-opacity="0.45" stroke-width="1.5" />
    <text x="64" y="388" font-family="sans-serif" font-size="15" font-weight="600" letter-spacing="1.5" fill="${accentColor}">AURUM NEWS · FOTOREPORTAJE EDITORIAL</text>
  </svg>`;

  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
};

window.AURUM_FALLBACK_SVG = buildHeadlinePhoto(
  'Cobertura internacional verificada',
  'AURUM DESK',
  '#090D16',
  '#064E3B',
  '#FACC15'
);

const rawDemoItems = [
  {
    article_id: 'demo-1',
    title: 'Mercados globales ajustan expectativas ante nuevas políticas de innovación y capital',
    link: 'https://newsdata.io/',
    description: 'Analistas internacionales evalúan el impacto de las tasas y la inversión tecnológica en las principales plazas financieras.',
    content: [
      'Los mercados financieros internacionales cerraron con movimientos moderados mientras los gestores analizan la trayectoria de los tipos de interés y la inversión en infraestructura digital.',
      'El sector tecnológico y las cadenas de suministro vinculadas a semiconductores concentraron gran parte del volumen negociado.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    source_id: 'Aurum Wire',
    category: ['top'],
    language: 'es',
    country: ['us', 'es'],
    bgA: '#0F172A',
    bgB: '#92400E',
    accent: '#FACC15'
  },
  {
    article_id: 'demo-2',
    title: 'Cumbre de infraestructura digital impulsa redes de fibra submarina y soberanía de datos',
    link: 'https://newsdata.io/',
    description: 'Gobiernos y operadores presentan proyectos para ampliar la conectividad de baja latencia entre continentes.',
    content: [
      'Representantes de telecomunicaciones y autoridades digitales anunciaron nuevas inversiones en cables submarinos y nodos de intercambio para reducir la latencia transoceánica.',
      'La iniciativa busca fortalecer la resiliencia de las redes críticas frente a incidencias climáticas o de hardware.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
    source_id: 'Global Desk',
    category: ['top'],
    language: 'es',
    country: ['es', 'mx'],
    bgA: '#090D16',
    bgB: '#065F46',
    accent: '#34D399'
  },
  {
    article_id: 'demo-3',
    title: 'Empresas industriales aceleran transición energética con contratos de suministro limpio',
    link: 'https://newsdata.io/',
    description: 'Compañías manufactureras firman acuerdos de energía renovable a largo plazo para estabilizar costos operativos.',
    content: [
      'Un número creciente de grupos industriales ha optado por contratos bilaterales de energía solar y eólica para blindar sus márgenes frente a la volatilidad energética.',
      'La eficiencia energética y la electrificación de procesos térmicos ya reducen de forma medible el costo unitario de producción.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 50 * 60 * 1000).toISOString(),
    source_id: 'Capital Review',
    category: ['business'],
    language: 'es',
    country: ['es', 'co'],
    bgA: '#1E1B4B',
    bgB: '#B45309',
    accent: '#FBBF24'
  },
  {
    article_id: 'demo-4',
    title: 'Nuevas arquitecturas de modelos abiertos optimizan inferencia en equipos locales',
    link: 'https://newsdata.io/',
    description: 'Investigadores logran mayor precisión con menor consumo de memoria mediante cuantización avanzada.',
    content: [
      'Equipos de ingeniería en sistemas han presentado técnicas de compresión y atención dispersa que permiten ejecutar modelos complejos con menor huella de memoria.',
      'El avance facilita aplicaciones privadas de asistencia técnica y análisis documental sin depender exclusivamente de clústeres remotos.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 80 * 60 * 1000).toISOString(),
    source_id: 'Tech Chronicle',
    category: ['technology'],
    language: 'es',
    country: ['us'],
    bgA: '#082F49',
    bgB: '#047857',
    accent: '#2DD4BF'
  },
  {
    article_id: 'demo-5',
    title: 'Observatorios astronómicos refinan mediciones de atmósferas exoplanetarias',
    link: 'https://newsdata.io/',
    description: 'Espectroscopía de alta resolución revela detalles sobre composición química y nubes en mundos lejanos.',
    content: [
      'Astrónomos publicaron un catálogo actualizado de espectros de transmisión que mejora la caracterización de exoplanetas templados situados fuera del sistema solar.',
      'Los datos combinan observaciones terrestres y orbitales para distinguir señales atmosféricas genuinas del ruido estelar.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    source_id: 'Cosmos Digest',
    category: ['science'],
    language: 'es',
    country: ['us', 'fr'],
    bgA: '#172554',
    bgB: '#5B21B6',
    accent: '#C084FC'
  },
  {
    article_id: 'demo-6',
    title: 'Estudio clínico destaca el impacto del sueño regular en la salud metabólica y cognitiva',
    link: 'https://newsdata.io/',
    description: 'La consistencia en los horarios de descanso muestra beneficios claros incluso en semanas laborales exigentes.',
    content: [
      'Especialistas en medicina preventiva subrayan que mantener horarios estables para dormir y despertar favorece la regulación glucémica y la consolidación de la memoria.',
      'Los investigadores recomiendan priorizar la higiene del sueño y la exposición a luz natural matutina.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    source_id: 'Med Pulse',
    category: ['health'],
    language: 'es',
    country: ['es', 'ar'],
    bgA: '#064E3B',
    bgB: '#0369A1',
    accent: '#38BDF8'
  },
  {
    article_id: 'demo-7',
    title: 'Preparación física y telemetría redefinen el rendimiento en torneos internacionales',
    link: 'https://newsdata.io/',
    description: 'Cuerpos técnicos integran análisis biomecánico y recuperación personalizada para prevenir lesiones.',
    content: [
      'Los equipos de alto rendimiento emplean sensores y métricas de carga para ajustar entrenamientos y prevenir sobrecargas musculares durante calendarios intensos.',
      'La planificación estratégica de los descansos se ha convertido en un factor decisivo en competencias de larga duración.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    source_id: 'Arena Press',
    category: ['sports'],
    language: 'es',
    country: ['es', 'ar'],
    bgA: '#450A0A',
    bgB: '#C2410C',
    accent: '#FB923C'
  },
  {
    article_id: 'demo-8',
    title: 'Festivales independientes apuestan por narrativas originales y coproducción global',
    link: 'https://newsdata.io/',
    description: 'Creadores audiovisuales consolidan alianzas creativas para llevar historias locales a audiencias amplias.',
    content: [
      'El circuito cultural y audiovisual registra un mayor intercambio de talento y financiación conjunta entre estudios independientes de distintas regiones.',
      'Las producciones que combinan identidad cultural auténtica con estándares técnicos elevados logran mayor proyección internacional.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    source_id: 'Culture Line',
    category: ['entertainment'],
    language: 'es',
    country: ['mx', 'fr'],
    bgA: '#3B0764',
    bgB: '#BE185D',
    accent: '#F472B6'
  },
  {
    article_id: 'demo-9',
    title: 'Corredores logísticos y acuerdos portuarios buscan agilizar el comercio regional',
    link: 'https://newsdata.io/',
    description: 'Modernización aduanera y digitalización documental reducen tiempos de tránsito en rutas marítimas.',
    content: [
      'Autoridades portuarias y operadores logísticos impulsan ventanillas únicas digitales para acelerar el despacho de mercancías y reducir cuellos de botella.',
      'La trazabilidad en tiempo real permite a exportadores y distribuidores anticipar retrasos y optimizar inventarios.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
    source_id: 'World Dispatch',
    category: ['world'],
    language: 'es',
    country: ['co', 'mx'],
    bgA: '#0F172A',
    bgB: '#0F766E',
    accent: '#2DD4BF'
  },
  {
    article_id: 'demo-10',
    title: 'Banca digital y pagos instantáneos aceleran inclusión financiera en pymes',
    link: 'https://newsdata.io/',
    description: 'Pequeños comercios adoptan herramientas de conciliación automática y crédito ágil.',
    content: [
      'Las plataformas financieras enfocadas en pequeñas empresas reportan mayor adopción de cobros digitales y gestión de flujo de caja en tiempo real.',
      'La reducción de comisiones y la interoperabilidad entre redes impulsan el comercio formal.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 7 * 3600 * 1000).toISOString(),
    source_id: 'FinTech Ledger',
    category: ['business'],
    language: 'es',
    country: ['mx', 'co'],
    bgA: '#1E293B',
    bgB: '#A16207',
    accent: '#FACC15'
  },
  {
    article_id: 'demo-11',
    title: 'Ciberseguridad basada en identidad cero confianza protege servicios en la nube',
    link: 'https://newsdata.io/',
    description: 'Organizaciones refuerzan autenticación multifactor y auditoría continua de accesos.',
    content: [
      'Los responsables de seguridad tecnológica priorizan arquitecturas zero-trust para minimizar la superficie de ataque en entornos híbridos.',
      'La automatización de respuestas ante anomalías reduce el tiempo de contención de incidentes.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
    source_id: 'Cyber Brief',
    category: ['technology'],
    language: 'es',
    country: ['us', 'es'],
    bgA: '#020617',
    bgB: '#1D4ED8',
    accent: '#60A5FA'
  },
  {
    article_id: 'demo-12',
    title: 'Avances en biotecnología aceleran pruebas de materiales biodegradables de alto rendimiento',
    link: 'https://newsdata.io/',
    description: 'Nuevos biopolímeros ofrecen resistencia mecánica comparable a plásticos convencionales.',
    content: [
      'Laboratorios de ciencia de materiales desarrollan compuestos derivados de biomasa que se degradan en condiciones controladas sin liberar microplásticos.',
      'La industria del empaque evalúa su escalado comercial durante el próximo año.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 9 * 3600 * 1000).toISOString(),
    source_id: 'BioLab News',
    category: ['science'],
    language: 'es',
    country: ['es', 'fr'],
    bgA: '#052E16',
    bgB: '#15803D',
    accent: '#4ADE80'
  },
  {
    article_id: 'demo-13',
    title: 'Nutrición basada en evidencia destaca fibra soluble y micronutrientes en la dieta diaria',
    link: 'https://newsdata.io/',
    description: 'Guías alimentarias enfatizan alimentos frescos, legumbres y variedad vegetal.',
    content: [
      'Nutricionistas señalan que la diversidad de vegetales, frutas y legumbres apoya la microbiota intestinal y la saciedad sostenida.',
      'Pequeños cambios en la preparación diaria generan mejoras duraderas en los hábitos alimentarios.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 10 * 3600 * 1000).toISOString(),
    source_id: 'Vitality Journal',
    category: ['health'],
    language: 'es',
    country: ['ar', 'es'],
    bgA: '#134E4A',
    bgB: '#059669',
    accent: '#6EE7B7'
  },
  {
    article_id: 'demo-14',
    title: 'Formatos juveniles y torneos regionales impulsan nuevas canteras deportivas',
    link: 'https://newsdata.io/',
    description: 'Federaciones y academias invierten en formación integral y desarrollo táctico temprano.',
    content: [
      'Los programas formativos combinan entrenamiento técnico con seguimiento académico para acompañar el crecimiento integral de los atletas jóvenes.',
      'Los torneos regionales ofrecen mayor roce competitivo antes del salto profesional.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 11 * 3600 * 1000).toISOString(),
    source_id: 'Sportiva',
    category: ['sports'],
    language: 'es',
    country: ['mx', 'ar'],
    bgA: '#1E1B4B',
    bgB: '#BE123C',
    accent: '#FDA4AF'
  },
  {
    article_id: 'demo-15',
    title: 'Museos interactivos integran audio inmersivo y recorridos digitales accesibles',
    link: 'https://newsdata.io/',
    description: 'Espacios culturales amplían su alcance con experiencias narrativas para todo público.',
    content: [
      'Instituciones culturales incorporan guías de audio multilingües y recursos visuales de alto contraste para enriquecer la visita presencial y remota.',
      'El diseño accesible permite que más visitantes conecten con el patrimonio histórico y artístico.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
    source_id: 'Arts & Stage',
    category: ['entertainment'],
    language: 'es',
    country: ['es', 'mx'],
    bgA: '#27272A',
    bgB: '#7E22CE',
    accent: '#D8B4FE'
  },
  {
    article_id: 'demo-16',
    title: 'Ciudades inteligentes optimizan transporte público con datos de movilidad urbana',
    link: 'https://newsdata.io/',
    description: 'Sistemas de planificación reducen congestionamientos y mejoran tiempos de traslado.',
    content: [
      'Municipios y equipos de ingeniería urbana utilizan modelos de flujo vehicular para ajustar frecuencias y carriles preferenciales.',
      'La coordinación entre transporte masivo y ciclovías mejora la calidad del aire en zonas céntricas.'
    ].join('\n\n'),
    pubDate: new Date(Date.now() - 13 * 3600 * 1000).toISOString(),
    source_id: 'Civic Horizon',
    category: ['world'],
    language: 'es',
    country: ['co', 'es'],
    bgA: '#0F172A',
    bgB: '#0369A1',
    accent: '#7DD3FC'
  }
];

window.AURUM_MOCK_NEWS = rawDemoItems.map((item) => ({
  ...item,
  image_url: buildHeadlinePhoto(item.title, item.source_id, item.bgA, item.bgB, item.accent)
}));

window.buildHeadlinePhoto = buildHeadlinePhoto;