import './PatientsList.css';

interface Patient {
  name: string;
  gender: string;
  age: number;
  avatar: string;
  active?: boolean;
}

const patients: Patient[] = [
  { name: 'Emily Williams', gender: 'Female', age: 18, avatar: 'https://i.pravatar.cc/48?img=1' },
  { name: 'Ryan Johnson', gender: 'Male', age: 45, avatar: 'https://i.pravatar.cc/48?img=11' },
  { name: 'Brandon Mitchell', gender: 'Male', age: 36, avatar: 'https://i.pravatar.cc/48?img=53' },
  { name: 'Jessica Taylor', gender: 'Female', age: 28, avatar: 'https://i.pravatar.cc/48?img=5', active: true },
  { name: 'Samantha Johnson', gender: 'Female', age: 56, avatar: 'https://i.pravatar.cc/48?img=9' },
  { name: 'Ashley Martinez', gender: 'Female', age: 54, avatar: 'https://i.pravatar.cc/48?img=23' },
  { name: 'Olivia Brown', gender: 'Female', age: 32, avatar: 'https://i.pravatar.cc/48?img=25' },
  { name: 'Tyler Davis', gender: 'Male', age: 19, avatar: 'https://i.pravatar.cc/48?img=59' },
  { name: 'Kevin Anderson', gender: 'Male', age: 30, avatar: 'https://i.pravatar.cc/48?img=60' },
  { name: 'Dylan Thompson', gender: 'Male', age: 36, avatar: 'https://i.pravatar.cc/48?img=56' },
  { name: 'Nathan Evans', gender: 'Male', age: 58, avatar: 'https://i.pravatar.cc/48?img=57' },
  { name: 'Mike Nolan', gender: 'Male', age: 31, avatar: 'https://i.pravatar.cc/48?img=68' },
];

export default function PatientsList() {
  return (
    <aside className="patients-panel" id="patients-panel">
      <div className="patients-header">
        <h2 className="patients-title">Patients</h2>
        <button className="patients-search-btn" id="search-patients-btn" aria-label="Search patients">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="8.167" cy="8.167" r="5.667" stroke="#072635" strokeWidth="1.5"/>
            <path d="M15.5 15.5l-3.083-3.083" stroke="#072635" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      <div className="patients-list" id="patients-list">
        {patients.map((patient, index) => (
          <div
            key={index}
            className={`patient-card ${patient.active ? 'patient-card--active' : ''}`}
            id={`patient-${patient.name.toLowerCase().replace(/\s/g, '-')}`}
          >
            <img
              src={patient.avatar}
              alt={patient.name}
              className="patient-avatar"
            />
            <div className="patient-info">
              <span className="patient-name">{patient.name}</span>
              <span className="patient-meta">{patient.gender}, {patient.age}</span>
            </div>
            <button className="patient-more-btn" aria-label={`More options for ${patient.name}`}>
              <svg width="4" height="18" viewBox="0 0 4 18" fill="none">
                <circle cx="2" cy="2" r="2" fill="#072635"/>
                <circle cx="2" cy="9" r="2" fill="#072635"/>
                <circle cx="2" cy="16" r="2" fill="#072635"/>
              </svg>
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
}
