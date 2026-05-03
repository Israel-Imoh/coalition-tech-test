import './PatientProfile.css';
import LabResults from './LabResults';

const profileDetails = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="4" width="14" height="14" rx="2" stroke="#072635" strokeWidth="1.5"/>
        <path d="M13 2v4M7 2v4M3 8h14" stroke="#072635" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Date Of Birth',
    value: 'August 23, 1996',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="7" r="4" stroke="#072635" strokeWidth="1.5"/>
        <path d="M3 18c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="#072635" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Gender',
    value: 'Female',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 5c0-1.1.9-2 2-2h10a2 2 0 012 2v8l-3.5 4H5a2 2 0 01-2-2V5z" stroke="#072635" strokeWidth="1.5"/>
        <path d="M13.5 13v4l3.5-4h-3.5z" stroke="#072635" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="7" cy="8" r="0.75" fill="#072635"/>
        <circle cx="10" cy="8" r="0.75" fill="#072635"/>
        <circle cx="13" cy="8" r="0.75" fill="#072635"/>
      </svg>
    ),
    label: 'Contact Info.',
    value: '(415) 555-1234',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 7l7-5 7 5v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" stroke="#072635" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 17V11h4v6" stroke="#072635" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Emergency Contacts',
    value: '(415) 555-5678',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 18s-6-4.35-6-9.5A5.5 5.5 0 0110 3a5.5 5.5 0 016 5.5c0 5.15-6 9.5-6 9.5z" stroke="#072635" strokeWidth="1.5"/>
        <circle cx="10" cy="8.5" r="2" stroke="#072635" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Insurance Provider',
    value: 'Sunrise Health Assurance',
  },
];

export default function PatientProfile() {
  return (
    <aside className="profile-panel" id="patient-profile-panel">
      <section className="profile-card" id="profile-card">
        <div className="profile-avatar-wrapper">
          <img
            src="https://i.pravatar.cc/200?img=5"
            alt="Jessica Taylor"
            className="profile-avatar"
          />
        </div>
        <h2 className="profile-name">Jessica Taylor</h2>
        
        <div className="profile-details">
          {profileDetails.map((detail, index) => (
            <div key={index} className="profile-detail-item">
              <div className="profile-detail-icon">{detail.icon}</div>
              <div className="profile-detail-text">
                <span className="profile-detail-label">{detail.label}</span>
                <span className="profile-detail-value">{detail.value}</span>
              </div>
            </div>
          ))}
        </div>

        <button className="profile-cta-btn" id="show-all-info-btn">
          Show All Information
        </button>
      </section>

      <LabResults />
    </aside>
  );
}
