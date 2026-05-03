import './VitalCards.css';

const vitals = [
  {
    label: 'Respiratory Rate',
    value: '20 bpm',
    status: 'Normal',
    color: '#e0f3fa',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="32" fill="#e0f3fa"/>
        <path d="M20 38c2-6 6-18 12-18s10 12 12 18" stroke="#3b9fc9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 32h6l3-8 6 16 3-8h6" stroke="#3b9fc9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: 'Temperature',
    value: '98.6°F',
    status: 'Normal',
    color: '#ffe6e9',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="32" fill="#ffe6e9"/>
        <rect x="28" y="18" width="8" height="20" rx="4" stroke="#e74c3c" strokeWidth="2"/>
        <circle cx="32" cy="42" r="5" stroke="#e74c3c" strokeWidth="2" fill="#e74c3c" fillOpacity="0.3"/>
        <line x1="32" y1="38" x2="32" y2="28" stroke="#e74c3c" strokeWidth="2" strokeLinecap="round"/>
        <line x1="36" y1="26" x2="38" y2="26" stroke="#e74c3c" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="36" y1="30" x2="38" y2="30" stroke="#e74c3c" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'Heart Rate',
    value: '78 bpm',
    status: 'Lower than Average',
    statusIcon: 'down',
    color: '#ffe6f1',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <rect width="64" height="64" rx="32" fill="#ffe6f1"/>
        <path d="M32 45s-12-7.5-12-15c0-4.5 3.5-8 7.5-8 2.5 0 4.5 1.5 4.5 1.5s2-1.5 4.5-1.5c4 0 7.5 3.5 7.5 8 0 7.5-12 15-12 15z" fill="#e74c60" fillOpacity="0.3" stroke="#e74c60" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function VitalCards() {
  return (
    <div className="vital-cards" id="vital-cards">
      {vitals.map((vital, index) => (
        <div
          key={index}
          className="vital-card"
          style={{ backgroundColor: vital.color }}
          id={`vital-${vital.label.toLowerCase().replace(/\s/g, '-')}`}
        >
          <div className="vital-card-icon">{vital.icon}</div>
          <span className="vital-card-label">{vital.label}</span>
          <span className="vital-card-value">{vital.value}</span>
          <div className="vital-card-status">
            {vital.statusIcon === 'down' && (
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path d="M1 1L5 5L9 1" stroke="#072635" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
            <span>{vital.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
