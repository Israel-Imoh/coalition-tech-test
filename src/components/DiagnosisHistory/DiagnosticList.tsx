import './DiagnosticList.css';

interface DiagnosticItem {
  problem: string;
  description: string;
  status: string;
}

const diagnostics: DiagnosticItem[] = [
  {
    problem: 'Hypertension',
    description: 'Chronic high blood pressure',
    status: 'Under Observation',
  },
  {
    problem: 'Type 2 Diabetes',
    description: 'Insulin resistance and elevated blood sugar',
    status: 'Cured',
  },
  {
    problem: 'Asthma',
    description: 'Recurrent episodes of bronchial constriction',
    status: 'Inactive',
  },
  {
    problem: 'Osteoarthritis',
    description: 'Degenerative joint disease',
    status: 'Under Observation',
  },
];

export default function DiagnosticList() {
  return (
    <section className="diagnostic-list-section" id="diagnostic-list">
      <h2 className="diagnostic-list-title">Diagnostic List</h2>
      <div className="diagnostic-table-wrapper">
        <table className="diagnostic-table">
          <thead>
            <tr>
              <th>Problem/Diagnosis</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {diagnostics.map((item, index) => (
              <tr key={index}>
                <td>{item.problem}</td>
                <td>{item.description}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
