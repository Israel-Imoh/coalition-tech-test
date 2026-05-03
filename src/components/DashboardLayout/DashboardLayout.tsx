import './DashboardLayout.css';
import PatientsList from '../PatientsList/PatientsList';
import DiagnosisHistory from '../DiagnosisHistory/DiagnosisHistory';
import PatientProfile from '../PatientProfile/PatientProfile';

export default function DashboardLayout() {
  return (
    <div className="dashboard-layout" id="dashboard-layout">
      <div className="dashboard-left">
        <PatientsList />
      </div>
      <div className="dashboard-center">
        <DiagnosisHistory />
      </div>
      <div className="dashboard-right">
        <PatientProfile />
      </div>
    </div>
  );
}
