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

/** Hero: the project book on the left, the document list it turns into on the right. */
export function ReaderScreen() {
  return (
    <figure className="reader">
      <div className="window" aria-hidden="true">
        <div className="titlebar">
          <span className="file">Project manual.pdf</span>
          <span className="meta">Page 612 of 1,184</span>
        </div>
        <div className="split">
          <div className="book">
            <p className="book-head"><span>Section 23 74 00</span><span>Packaged Outdoor HVAC Equipment</span></p>
            <p className="book-part">1.3 Submittals</p>
            <p><b>A.</b> <span className="hit h1">Product data for each rooftop unit, with options marked.</span></p>
            <p><b>B.</b> <span className="hit h2">Shop drawings showing roof curbs and duct openings.</span></p>
            <p><b>C.</b> Coordinate roof openings with other trades before ordering.</p>
            <p className="book-part">1.4 Closeout</p>
            <p><b>A.</b> <span className="hit h3">Operation and maintenance manual for each unit.</span></p>
            <p><b>B.</b> <span className="hit h4">Compressor warranty, signed by the manufacturer.</span></p>
            <i className="scan" />
          </div>
          <div className="found">
            <p className="found-head"><b>Documents found</b><span>This page: 4</span></p>
            {[
              ['Rooftop unit product data', '1.3 A', 'r1'],
              ['Roof curb shop drawings', '1.3 B', 'r2'],
              ['Rooftop unit O&M manual', '1.4 A', 'r3'],
              ['Compressor warranty', '1.4 B', 'r4'],
            ].map(([name, para, row]) => (
              <div className={`found-row ${row}`} key={name}>
                <span>{name}<small>23 74 00, {para}, page 612</small></span>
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
      <div className="ui">
        <p className="ui-head"><b>Document list</b><span>Division 23</span></p>
        {[['Duct shop drawings', '23 31 00', '641'], ['Duct insulation data', '23 07 00', '587'], ['Diffuser schedule', '23 37 00', '655'], ['Balancing report', '23 05 93', '574']].map(([name, section, page]) => (
          <div className="ui-row" key={name}><span>{name}<small>{section}</small></span><span className="num">p. {page}</span></div>
        ))}
      </div>
    </div>
  );
}

export function MarkedVisual() {
  return (
    <div className="vis" aria-hidden="true">
      <div className="ui sheet-ui">
        <p className="ui-head"><b>Rooftop unit</b><span>Tag RTU-3</span></p>
        <div className="spec-grid">
          <span>Cooling</span><span>Voltage</span><span>Airflow</span>
          <span>7.5 tons</span><span>208/3</span><span>3,000 cfm</span>
          <span className="on">10 tons</span><span className="on">460/3</span><span className="on">4,000 cfm</span>
          <span>12.5 tons</span><span>460/3</span><span>5,000 cfm</span>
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
      <div className="ui">
        <p className="ui-head"><b>Rooftop unit data</b><Status kind="you">Revise</Status></p>
        <p className="note"><small>Architect’s comment</small>Show the hail guards on RTU‑3.</p>
        <p className="note reply"><small>Floxr</small>Marked on page 2. Ready for you to check.</p>
      </div>
    </div>
  );
}

export function ProgressVisual() {
  return (
    <div className="vis" aria-hidden="true">
      <div className="ui">
        <p className="ui-head"><b>This week</b><span>Friday</span></p>
        <div className="ui-row"><span>Duct drawings</span><Status kind="ok">Ready</Status></div>
        <div className="ui-row"><span>Insulation data</span><Status kind="wait">In review</Status></div>
        <div className="ui-row"><span>Controls supplier</span><Status kind="you">Need from you</Status></div>
      </div>
    </div>
  );
}

export function CloseoutVisual() {
  return (
    <div className="vis" aria-hidden="true">
      <div className="ui">
        <p className="ui-head"><b>Closeout pack</b><span>4 parts</span></p>
        {['1. O&M manuals', '2. Warranties', '3. Balancing report', '4. Record drawings'].map((name) => (
          <div className="ui-row tight" key={name}><span>{name}</span><Tick /></div>
        ))}
      </div>
    </div>
  );
}

export function SendVisual() {
  return (
    <div className="tile sky" aria-hidden="true">
      <div className="ui">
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
        <p className="ui-head"><b>Your review</b><span>3 files</span></p>
        <div className="ui-row"><span>Rooftop unit data<small>12 pages</small></span><Status kind="ok">Looks right</Status></div>
        <div className="ui-row"><span>Duct drawings<small>8 pages</small></span><Status kind="ok">Looks right</Status></div>
        <div className="ui-row"><span>Diffuser schedule<small>4 pages</small></span><Status kind="you">Change asked</Status></div>
        <div className="actions"><span className="btn main">Download to submit</span></div>
      </div>
    </div>
  );
}
