import './LabResults.css';

const labItems = [
  'Blood Tests',
  'CT Scans',
  'Radiology Reports',
  'X-Rays',
  'Urine Test',
];

export default function LabResults() {
  return (
    <section className="lab-results" id="lab-results">
      <h2 className="lab-results-title">Lab Results</h2>
      <ul className="lab-results-list">
        {labItems.map((item, index) => (
          <li key={index} className="lab-result-item">
            <span className="lab-result-name">{item}</span>
            <button className="lab-result-download" aria-label={`Download ${item}`}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M15.75 11.25v3a1.5 1.5 0 01-1.5 1.5h-10.5a1.5 1.5 0 01-1.5-1.5v-3" stroke="#072635" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M5.25 7.5L9 11.25l3.75-3.75" stroke="#072635" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M9 11.25v-9" stroke="#072635" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
