import Fill from './Fill';
import { SAMPLE } from '@/lib/founder';

export default function SampleTable({ compact = false }: { compact?: boolean }) {
  const rows = compact ? SAMPLE.rows.slice(0, 5) : SAMPLE.rows;
  return (
    <div className="sheet">
      <table className={compact ? 'list compact' : 'list'}>
        <caption>
          <strong>Document list</strong>
          <span>{SAMPLE.isReal ? SAMPLE.label : <mark className="fill">{SAMPLE.placeholderLabel}</mark>}</span>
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
          {rows.map((r) => (
            <tr key={r.document}>
              <th scope="row">{r.document}</th>
              <td data-label="Section">
                <span className="num">{r.section}</span>
                {!compact && <span className="section-title">{r.title}</span>}
              </td>
              <td data-label="Paragraph"><Fill>{r.paragraph}</Fill></td>
              <td data-label="Page"><Fill>{r.page}</Fill></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
