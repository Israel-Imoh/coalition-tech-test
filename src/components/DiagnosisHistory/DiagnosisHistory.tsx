import './DiagnosisHistory.css';
import BloodPressureChart from './BloodPressureChart';
import VitalCards from './VitalCards';
import DiagnosticList from './DiagnosticList';

export default function DiagnosisHistory() {
  return (
    <main className="diagnosis-panel" id="diagnosis-panel">
      <section className="diagnosis-history-section" id="diagnosis-history">
        <h1 className="diagnosis-title">Diagnosis History</h1>
        <BloodPressureChart />
        <VitalCards />
      </section>
      <DiagnosticList />
    </main>
  );
}
