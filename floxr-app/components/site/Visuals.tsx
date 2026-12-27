/* eslint-disable @next/next/no-img-element -- small static SVG logo, nothing to optimise */
/**
 * Product screens drawn in HTML, using example data for a made-up school job.
 * They are illustrations: hidden from screen readers, with a visible caption
 * saying the data is an example.
 */
const Tick = () => (
  <svg className="tick" viewBox="0 0 16 16" width="16" height="16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const Status = ({ kind, children }: { kind: 'ok' | 'wait' | 'you'; children: string }) => (
  <span className={`state ${kind}`}>{children}</span>
);

const Logo = () => <img className="logo-s" src="/floxr-logo-static.svg" alt="" width="46" height="24" />;

/** Every sheet Floxr prepares opens with the same header. */
const Letterhead = ({ no, rev }: { no: string; rev: string }) => (
  <div className="letterhead">
    <Logo />
    <span>Example Elementary School<br /><span className="wide">Classroom Wing Addition</span></span>
    <span className="no">{no}<br />{rev}</span>
  </div>
);

/** Rooftop unit drawn the way it appears on a manufacturer's sheet. */
const Unit = ({ cloud = false }: { cloud?: boolean }) => (
  <svg className="unit" viewBox="0 0 300 172" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
    <path d="M40 66h180v78H40zM40 66l42-32h180l-42 32M220 144l42-32V34M58 66v78M112 66v78M166 66v78" />
    <path strokeWidth=".8" d="M63 74h44M63 80h44M63 86h44M63 92h44M63 98h44M63 104h44M63 110h44M63 116h44M63 122h44M63 128h44M63 134h44M119 74h40v62h-40zM173 74h40v62h-40zM153 102v8M207 102v8" />
    <g strokeWidth=".9"><ellipse cx="122" cy="49" rx="25" ry="9" /><ellipse cx="122" cy="49" rx="6" ry="2.4" /><ellipse cx="194" cy="49" rx="25" ry="9" /><ellipse cx="194" cy="49" rx="6" ry="2.4" />
      <path d="M97 49h19M128 49h19M108 42l10 5M126 51l10 5M108 56l10-5M126 47l10-5M169 49h19M200 49h19M180 42l10 5M198 51l10 5M180 56l10-5M198 47l10-5" /></g>
    <g stroke="#4a5463" strokeWidth=".7"><path d="M40 150v14M220 150v14M40 158h180M44 155l-4 3 4 3M216 155l4 3-4 3M268 34v78M263 34h10M263 112h10" /></g>
    <g fill="#4a5463" stroke="none" fontSize="9"><text x="118" y="170">88 in</text><text x="273" y="77">41 in</text></g>
    {cloud ? (
      <g className="cloud" stroke="#c2410c" strokeWidth="1.8"><path d="M54 72a8 8 0 0 1 14-7 8 8 0 0 1 14 0 8 8 0 0 1 14 0 8 8 0 0 1 16 7 8 8 0 0 1 2 14 8 8 0 0 1 0 14 8 8 0 0 1 0 14 8 8 0 0 1 0 14 8 8 0 0 1-9 14 8 8 0 0 1-14 1 8 8 0 0 1-14 0 8 8 0 0 1-14 0 8 8 0 0 1-9-15 8 8 0 0 1 0-14 8 8 0 0 1 0-14 8 8 0 0 1 0-14 8 8 0 0 1 0-14z" /><path d="M54 104 24 92" /><path d="M21 78 9 98h24z" fill="#fff" /><text x="18" y="95" fill="#c2410c" stroke="none" fontSize="11" fontWeight="700">2</text></g>
    ) : null}
  </svg>
);

/** Hero: the project book on the left, the document list it turns into on the right. */
export function ReaderScreen() {
  return (
    <figure className="reader">
      <div className="window" aria-hidden="true">
        <div className="titlebar">
          <Logo />
          <span className="file">Project manual.pdf</span>
          <span className="meta">Page 612<span className="wide"> of 1,184</span></span>
        </div>
        <div className="split">
          <div className="thumbs">{['610', '611', '612', '613'].map((n) => <span className={n === '612' ? 'on' : ''} key={n}><i />{n}</span>)}</div>
          <div className="book">
            <p className="book-head"><span>Section 23 74 00</span><span>Packaged Outdoor HVAC Equipment</span></p>
            <p className="book-part">1.3 Submittals</p>
            <p><b>A.</b> <span className="hit h1">Product data for each rooftop unit, with options marked.</span></p>
            <p><b>B.</b> <span className="hit h2">Shop drawings showing roof curbs and duct openings.</span></p>
            <p><b>C.</b> Coordinate roof openings with other trades before ordering.</p>
            <p><b>D.</b> Submit each item under its section number. Identify the unit tag.</p>
            <p className="book-part">1.4 Closeout</p>
            <p><b>A.</b> <span className="hit h3">Operation and maintenance manual for each unit.</span></p>
            <p><b>B.</b> <span className="hit h4">Compressor warranty, signed by the manufacturer.</span></p>
            <p className="book-foot"><span>Example Elementary School</span><span>23 74 00 - 3</span></p>
            <i className="scan" />
          </div>
          <div className="found">
            <p className="found-head"><b>Documents found</b><span>This page: 4</span></p>
            {[
              ['Rooftop unit product data', '1.3 A', 'r1', '01'],
              ['Roof curb shop drawings', '1.3 B', 'r2', '02'],
              ['Rooftop unit O&M manual', '1.4 A', 'r3', '03'],
              ['Compressor warranty', '1.4 B', 'r4', '04'],
            ].map(([name, para, row, no]) => (
              <div className={`found-row ${row}`} key={name}>
                <span>{name}<small>23 74 00-{no}, paragraph {para}</small></span>
                <Tick />
              </div>
            ))}
          </div>
        </div>
        <div className="toast">
          <Tick />
          <span><b>Checked by a person</b><small>All 4 match the project book</small></span>
        </div>
      </div>
      <figcaption>Example screen. Not a client project.</figcaption>
    </figure>
  );
}

export function ListVisual() {
  return (
    <div className="vis" aria-hidden="true">
      <div className="paper-sheet">
        <Letterhead no="Division 23" rev="Rev. 0" />
        <p className="sheet-title">Document list</p>
        <div className="register">
          <span>No.</span><span>Document</span><span>Page</span>
          {[['23 05 93-01', 'Balancing report', '574'], ['23 07 00-01', 'Duct insulation data', '587'], ['23 09 00-01', 'Controls sequence', '688'], ['23 31 00-01', 'Duct shop drawings', '641'], ['23 37 00-01', 'Diffuser schedule', '655'], ['23 74 00-01', 'Rooftop unit data', '612'], ['23 74 00-02', 'Roof curb drawings', '612'], ['23 74 00-03', 'Rooftop unit manual', '612']].map((row) => row.map((cell) => <span key={row[0] + cell}>{cell}</span>))}
        </div>
      </div>
    </div>
  );
}

export function MarkedVisual() {
  return (
    <div className="vis" aria-hidden="true">
      <div className="paper-sheet">
        <Letterhead no="23 74 00-01" rev="Page 1 of 12" />
        <p className="sheet-title">Rooftop unit, tag RTU-3</p>
        <Unit />
        <div className="spec-grid">
          <span>Cooling</span><span>Voltage</span><span>Airflow</span>
          <span>7.5 tons</span><span>208/3/60</span><span>3,000 cfm</span>
          <span className="on">10 tons</span><span className="on">460/3/60</span><span className="on">4,000 cfm</span>
          <span>12.5 tons</span><span>460/3/60</span><span>5,000 cfm</span>
        </div>
        <div className="options">
          <span className="box on"><Tick />Economizer</span>
          <span className="box on"><Tick />Hail guards</span>
          <span className="box"><i />Powered exhaust</span>
        </div>
      </div>
    </div>
  );
}

export function CorrectionVisual() {
  return (
    <div className="vis" aria-hidden="true">
      <div className="paper-sheet">
        <Letterhead no="23 74 00-01" rev="Rev. 1" />
        <p className="note"><small>Architect’s comment</small>Show the hail guards on RTU‑3.</p>
        <Unit cloud />
        <p className="note reply"><small>Floxr</small>Hail guards marked on page 2. Ready for you to check.</p>
      </div>
    </div>
  );
}

export function ProgressVisual() {
  return (
    <div className="vis" aria-hidden="true">
      <div className="paper-sheet">
        <Letterhead no="Weekly progress" rev="Friday" />
        <div className="ui-row first"><span>Duct shop drawings<small>23 31 00-01</small></span><Status kind="ok">Ready</Status></div>
        <div className="ui-row"><span>Duct insulation data<small>23 07 00-01</small></span><Status kind="wait">In review</Status></div>
        <div className="ui-row"><span>Controls supplier name<small>23 09 00-01</small></span><Status kind="you">Need from you</Status></div>
      </div>
    </div>
  );
}

export function CloseoutVisual() {
  return (
    <div className="vis" aria-hidden="true">
      <div className="binder">
        <img src="/floxr-logo-static.svg" alt="" width="64" height="33" />
        <p className="binder-title">Closeout documents</p>
        <p>Example Elementary School<br />Classroom Wing Addition, HVAC</p>
        {['O&M manuals', 'Warranties', 'Balancing report', 'Record drawings'].map((name, i) => (
          <p className="binder-row" key={name}><span>{i + 1}</span>{name}</p>
        ))}
        <span className="tabs"><i /><i /><i /><i /></span>
      </div>
    </div>
  );
}

export function SendVisual() {
  return (
    <div className="tile sky" aria-hidden="true">
      <div className="ui">
        <div className="ui-bar"><Logo /><span>Example Elementary School</span></div>
        <div className="received">
          <span className="pdf">PDF</span>
          <span><b>Project manual.pdf</b><small>1,184 pages received</small></span>
          <Tick />
        </div>
        <p className="finding"><small>Finding the HVAC sections</small></p>
        {['23 05 93 Balancing', '23 31 00 Ducts', '23 74 00 Rooftop units'].map((name) => (
          <div className="ui-row tight" key={name}><span className="num">{name}</span><Tick /></div>
        ))}
      </div>
    </div>
  );
}

export function PrepareVisual() {
  return (
    <div className="tile night" aria-hidden="true">
      <div className="ui">
        <div className="ui-bar"><Logo /><span>Project manual.pdf</span></div>
        <p className="ui-head"><b>Is this required?</b><span>Page 688</span></p>
        <p className="quote">“Submit <mark>wiring diagrams for each controller</mark>, showing field connections.”</p>
        <div className="ui-row"><span>Controls wiring diagrams<small>23 09 00, 1.4 B</small></span></div>
        <div className="actions"><span className="btn main">Yes, add it</span><span className="btn">Not required</span></div>
      </div>
      <p className="popup"><Tick />A person decides</p>
    </div>
  );
}

export function CheckVisual() {
  return (
    <div className="tile plain" aria-hidden="true">
      <div className="ui">
        <div className="ui-bar"><Logo /><span>Example Elementary School</span></div>
        <p className="ui-head"><b>Your review</b><span>3 files</span></p>
        <div className="ui-row"><span>Rooftop unit data<small>12 pages</small></span><Status kind="ok">Looks right</Status></div>
        <div className="ui-row"><span>Duct drawings<small>8 pages</small></span><Status kind="ok">Looks right</Status></div>
        <div className="ui-row"><span>Diffuser schedule<small>4 pages</small></span><Status kind="you">Change asked</Status></div>
        <div className="actions"><span className="btn main">Download to submit</span></div>
      </div>
    </div>
  );
}
