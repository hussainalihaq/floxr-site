/**
 * Small drawings of the deliverables, made in HTML. They are illustrations, so
 * they are hidden from screen readers and carry no job data or numbers.
 */
const Bar = ({ w, on }: { w: number; on?: boolean }) => <i className={on ? 'bar on' : 'bar'} style={{ width: `${w}%` }} />;

export function ListVisual() {
  return (
    <div className="vis" aria-hidden="true">
      <div className="paper">
        {['Product data', 'Shop drawings', 'Warranty', 'Manuals'].map((name) => (
          <div className="line" key={name}><span>{name}</span><em>Page</em></div>
        ))}
      </div>
    </div>
  );
}

export function MarkedVisual() {
  return (
    <div className="vis" aria-hidden="true">
      <div className="paper tilt">
        <b>Product sheet</b>
        <Bar w={92} /><Bar w={70} />
        <div className="picked"><Bar w={64} on /><em>Your model</em></div>
        <Bar w={84} /><Bar w={52} />
      </div>
    </div>
  );
}

export function CorrectionVisual() {
  return (
    <div className="vis" aria-hidden="true">
      <div className="bubble">Reviewer: wrong option marked</div>
      <div className="bubble mine">Updated. Ready for you to check.</div>
    </div>
  );
}

export function ProgressVisual() {
  return (
    <div className="vis" aria-hidden="true">
      <div className="paper">
        {[['Duct drawings', 'Ready'], ['Insulation', 'In review'], ['Controls', 'Needs you']].map(([name, state]) => (
          <div className="line" key={name}><span>{name}</span><em className="pill">{state}</em></div>
        ))}
      </div>
    </div>
  );
}

export function CloseoutVisual() {
  return (
    <div className="vis" aria-hidden="true">
      <div className="stack"><span>Manuals</span><span>Warranties</span><span>Final records</span></div>
    </div>
  );
}

export function SendVisual() {
  return (
    <div className="tile sky" aria-hidden="true">
      <div className="drop">Drop the project book here<span className="chip">Project book.pdf</span></div>
    </div>
  );
}

export function PrepareVisual() {
  return (
    <div className="tile night" aria-hidden="true">
      <div className="paper back" />
      <div className="paper tilt">
        <b>Document list</b>
        <Bar w={88} /><Bar w={74} on /><Bar w={80} /><Bar w={58} on /><Bar w={86} />
      </div>
    </div>
  );
}

export function CheckVisual() {
  return (
    <div className="tile plain" aria-hidden="true">
      <div className="paper">
        <b>Ready for your review</b>
        {['Product data', 'Shop drawings', 'Warranty'].map((name) => (
          <div className="line" key={name}><span>{name}</span><em className="tick">✓</em></div>
        ))}
        <span className="fake-button">You submit</span>
      </div>
    </div>
  );
}
