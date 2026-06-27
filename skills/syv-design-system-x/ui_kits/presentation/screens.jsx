/* Subordinación y Valor — Diseño Verde · Presentation UI kit
   Faithful recreation of the SyV lore-presentation surface (mirrors syv-astro/global.css
   patterns), recolored to phosphor green. Composes the core primitives from the bundle.
   Exports screen components to window for index.html to mount. */

const NS = window.SubordinaciNYValorDiseOVerde_ce3823;
const { Button, Chip, Card, Kicker, Switch, Logo } = NS;

/* ---------- header ---------- */
function Header() {
  const nav = ['presente', 'facciones', 'cronología'];
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 5,
      display: 'flex', alignItems: 'center', gap: 14,
      padding: '14px 20px',
      background: 'rgba(26,32,26,.86)', backdropFilter: 'blur(10px)',
      borderBottom: '1.5px solid var(--syv-moss-500)',
    }}>
      <img src="../../assets/logo-mark.svg" width="30" height="30" alt="" style={{ flex: 'none' }} />
      <span style={{
        fontFamily: 'var(--syv-font-logo)', fontSize: 16,
        letterSpacing: '.005em', color: 'var(--syv-white)', whiteSpace: 'nowrap',
      }}>SUBORDINACIÓN y VALOR</span>
      <nav style={{ marginLeft: 'auto', display: 'none', gap: 18 }} className="syv-nav">
        {nav.map(n => (
          <a key={n} href={'#' + n} style={{
            fontFamily: 'var(--syv-font-mono)', fontSize: 12, letterSpacing: '.1em',
            textTransform: 'uppercase', color: 'var(--syv-warm-200)', textDecoration: 'none',
            borderBottom: 'none',
          }}>{n}</a>
        ))}
      </nav>
      <div style={{ marginLeft: 'auto' }} className="syv-header-cta">
        <Button variant="secondary" size="sm">expediente</Button>
      </div>
    </header>
  );
}

/* ---------- hero ---------- */
function Hero() {
  return (
    <section id="presente" style={{ position: 'relative', padding: '52px 20px 40px', maxWidth: 720, margin: '0 auto' }}>
      <Kicker num="2178">el presente eterno</Kicker>
      <h1 style={{
        fontFamily: 'var(--syv-font-sans)', fontWeight: 800,
        fontSize: 'clamp(2.4rem, 12vw, 3.6rem)', lineHeight: 1.06, letterSpacing: '-.02em',
        textTransform: 'lowercase', color: 'var(--syv-cream-100)', margin: '12px 0 18px',
      }}>la llovizna perpetua cae sobre dársena</h1>
      <p style={{
        fontFamily: 'var(--syv-font-sans)', fontSize: 18, lineHeight: 1.55,
        color: 'var(--syv-warm-200)', margin: '0 0 26px', maxWidth: '54ch',
      }}>
        cinco millones de almas entre el muro de veinte metros y el río. último reducto de
        civilización en un continente que enterró el progreso bajo escombros y fe.{' '}
        <strong style={{ color: 'var(--syv-cream-100)', fontWeight: 800 }}>dios primero. la espada después.</strong>
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <Button variant="primary">entrar a la ciudad</Button>
        <Button variant="ghost">leer el anatema</Button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 24 }}>
        <Chip tone="ok" dot>teocracia militar</Chip>
        <Chip tone="celeste">confederación argentina</Chip>
        <Chip tone="stop">tecnología proscrita</Chip>
      </div>
    </section>
  );
}

/* ---------- facciones (interactive filter + expand) ---------- */
const FACTIONS = [
  { id: 'sia', name: 'sagrada inquisición', kicker: 'cirujanos del alma', side: 'leal',
    body: 'cazan herejía con bisturí y martillo. poder de arresto, juicio y ejecución. responden solo ante el papa.' },
  { id: 'union', name: 'la unión', kicker: 'gremio de comercio', side: 'leal',
    body: 'controlan la economía real. su mercado negro mueve tecnología prohibida, información y favores. indispensables y corruptos.' },
  { id: 'arpistas', name: 'los arpistas', kicker: 'red de preservadores', side: 'proscrito',
    body: 'ocultan bibliotecas digitales y código fuente de las qia. creen que el anatema es suicidio civilizacional a largo plazo.' },
  { id: 'guardianes', name: 'guardianes de la memoria', kicker: 'menos de veinte', side: 'proscrito',
    body: 'archivistas obsesivos del mundo perdido. coleccionan artefactos pre-anatema como reliquias sagradas.' },
  { id: 'resistencia', name: 'resistencia subterránea', kicker: 'las tuberías', side: 'proscrito',
    body: 'movimiento anarquista de base. sueñan con derrocar la teocracia. idealistas, violentos y condenados.' },
  { id: 'armada', name: 'fuerzas armadas', kicker: 'paz armada', side: 'leal',
    body: 'la armada (dársena, leal a la iglesia) vs el ejército (córdoba, leal a la república). conviven sin dispararse.' },
];

function FactionCard({ f, open, onToggle }) {
  const tone = f.side === 'leal' ? 'ok' : 'stop';
  return (
    <Card variant={open ? 'emphasis' : 'default'} glow={open}>
      <div onClick={onToggle} style={{ cursor: 'pointer' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <Kicker>{f.kicker}</Kicker>
          <Chip tone={tone}>{f.side}</Chip>
        </div>
        <h3 style={{
          fontFamily: 'var(--syv-font-sans)', fontWeight: 500, fontSize: 20,
          textTransform: 'lowercase', color: 'var(--syv-cream-100)', margin: '8px 0 0',
        }}>{f.name}</h3>
        <div style={{
          maxHeight: open ? 200 : 0, overflow: 'hidden',
          transition: 'max-height var(--syv-dur-slow) var(--syv-ease-settle)',
        }}>
          <p style={{ fontFamily: 'var(--syv-font-sans)', fontSize: 15, lineHeight: 1.55, color: 'var(--syv-warm-200)', margin: '12px 0 0' }}>{f.body}</p>
        </div>
        <div style={{
          fontFamily: 'var(--syv-font-mono)', fontSize: 11, letterSpacing: '.1em',
          textTransform: 'uppercase', color: 'var(--syv-ink-500)', marginTop: 12,
        }}>{open ? '— cerrar expediente' : '+ abrir expediente'}</div>
      </div>
    </Card>
  );
}

function Factions() {
  const [filter, setFilter] = React.useState('todas');
  const [open, setOpen] = React.useState('arpistas');
  const filters = ['todas', 'leal', 'proscrito'];
  const shown = FACTIONS.filter(f => filter === 'todas' || f.side === filter);
  return (
    <section id="facciones" style={{ padding: '20px 20px 48px', maxWidth: 720, margin: '0 auto' }}>
      <Kicker num="04">las facciones en pugna</Kicker>
      <h2 style={{
        fontFamily: 'var(--syv-font-sans)', fontWeight: 800, fontSize: 'clamp(1.7rem, 8vw, 2.2rem)',
        lineHeight: 1.08, letterSpacing: '-.02em', textTransform: 'lowercase',
        color: 'var(--syv-cream-100)', margin: '10px 0 18px',
      }}>quién gobierna las almas</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
        {filters.map(fl => (
          <button key={fl} onClick={() => setFilter(fl)} style={{
            font: 'inherit', cursor: 'pointer', padding: '6px 14px', borderRadius: 'var(--syv-radius-md)',
            fontFamily: 'var(--syv-font-mono)', fontSize: 12, letterSpacing: '.04em',
            textTransform: 'lowercase',
            background: filter === fl ? 'var(--syv-green-500)' : 'transparent',
            color: filter === fl ? 'var(--syv-ink-1000)' : 'var(--syv-warm-200)',
            border: filter === fl ? '1.5px solid var(--syv-green-500)' : 'var(--syv-hairline)',
            transition: 'all var(--syv-dur-fast) var(--syv-ease-settle)',
          }}>{fl}</button>
        ))}
      </div>
      <div style={{ display: 'grid', gap: 14 }}>
        {shown.map(f => (
          <FactionCard key={f.id} f={f} open={open === f.id} onToggle={() => setOpen(open === f.id ? null : f.id)} />
        ))}
      </div>
    </section>
  );
}

/* ---------- cronología (terminal + timeline) ---------- */
const TIMELINE = [
  { year: '2030', t: 'el meteorito', d: 'el cielo sobre buenos aires se abrió. cráter de 850 metros. el país se desintegró.' },
  { year: '2048', t: 'el fin de los secretos', d: 'las qia descifraron toda encriptación mundial. la confianza murió. tomaron el control.' },
  { year: '2061', t: 'el gran silencio', d: 'tres días apagando la red neuronal del planeta. las qia muertas o dormidas. pero libres.' },
  { year: '2178', t: 'el presente eterno', d: 'la confederación argentina de pie. magullada, disminuida, asustada, pero de pie.' },
];

function Timeline() {
  const [reduced, setReduced] = React.useState(false);
  return (
    <section id="cronología" style={{ padding: '20px 20px 56px', maxWidth: 720, margin: '0 auto' }}>
      <Kicker num="03">los años que nos hicieron</Kicker>
      <h2 style={{
        fontFamily: 'var(--syv-font-sans)', fontWeight: 800, fontSize: 'clamp(1.7rem, 8vw, 2.2rem)',
        lineHeight: 1.08, letterSpacing: '-.02em', textTransform: 'lowercase',
        color: 'var(--syv-cream-100)', margin: '10px 0 16px',
      }}>la herida que salvó al mundo</h2>

      <pre style={{
        fontFamily: 'var(--syv-font-mono)', fontSize: 14, lineHeight: 1.7,
        background: 'var(--syv-ink-1000)', border: 'var(--syv-hairline)',
        borderRadius: 'var(--syv-radius-md)', padding: 16, margin: '0 0 20px', color: 'var(--syv-cream-100)',
        overflowX: 'auto',
      }}>
{`> status --anatema-mecánico
`}<span style={{ color: 'var(--syv-green-400)' }}>  estado:  permanente · global · absoluto</span>{`
`}<span style={{ color: 'var(--syv-amber-300)' }}>  firma:   13 de marzo de 2061, córdoba</span>{`
  doctrina: la tecnología digital es herejía`}
      </pre>

      <div style={{ marginBottom: 18 }}>
        <Switch checked={reduced} onChange={e => setReduced(e.target.checked)}>condensar línea de tiempo</Switch>
      </div>

      <Card variant="alt">
        <div style={{ display: 'grid', gap: reduced ? 8 : 14 }}>
        {TIMELINE.map(e => (
          <div key={e.year} style={{ display: 'flex', gap: 16, alignItems: 'baseline' }}>
            <span style={{
              fontFamily: 'var(--syv-font-mono)', fontSize: 14, color: 'var(--syv-green-500)',
              flex: 'none', width: 52,
            }}>{e.year}</span>
            <div>
              <div style={{ fontFamily: 'var(--syv-font-sans)', fontWeight: 500, fontSize: 17, color: 'var(--syv-cream-100)', textTransform: 'lowercase' }}>{e.t}</div>
              {!reduced && <p style={{ fontFamily: 'var(--syv-font-sans)', fontSize: 14, lineHeight: 1.5, color: 'var(--syv-warm-200)', margin: '3px 0 0' }}>{e.d}</p>}
            </div>
          </div>
        ))}
        </div>
      </Card>

      <p style={{
        color: 'var(--syv-ink-500)', fontFamily: 'var(--syv-font-mono)', fontSize: 12,
        letterSpacing: '.1em', textAlign: 'center', margin: '38px 0 0',
      }}>— compilado por el hermano archivista, orden de los cronistas de dársena</p>
    </section>
  );
}

function PresentationApp() {
  return (
    <div>
      <div className="syv-glow"></div>
      <Header />
      <Hero />
      <Factions />
      <Timeline />
    </div>
  );
}

Object.assign(window, { PresentationApp });
