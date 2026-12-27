import { SAMPLE } from '@/lib/founder';

export default function SampleTable() {
  return (
    <div className="sheet">
      <table className="list">
        <caption>
          <strong>Document list</strong>
          <span>{SAMPLE.isReal ? SAMPLE.label : SAMPLE.exampleLabel}</span>
        </caption>
        <thead>
          <tr>
            <th scope="col">Document</th>
            <th scope="col">Section</th>
            <th scope="col">Paragraph</th>
            <th scope="col">Page</th>
          </tr>
        </thead>
        <tbody>
          {SAMPLE.rows.map((r) => (
            <tr key={r.document}>
              <th scope="row">{r.document}</th>
              <td data-label="Section">
                <span className="num">{r.section}</span>
                <span className="section-title">{r.title}</span>
              </td>
              <td data-label="Paragraph" className="num">{r.paragraph}</td>
              <td data-label="Page" className="num">{r.page}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
