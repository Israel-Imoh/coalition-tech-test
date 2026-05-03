import "./Navbar.css";

const navItems = [
  { label: "Overview", icon: "home", active: false },
  { label: "Patients", icon: "people", active: true },
  { label: "Schedule", icon: "calendar", active: false },
  { label: "Message", icon: "chat", active: false },
  { label: "Transactions", icon: "credit_card", active: false },
];

export default function Navbar() {
  return (
    <nav className="navbar" id="navbar">
      <div className="navbar-logo">
        <svg
          width="211"
          height="48"
          viewBox="0 0 211 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="24" cy="24" r="20" fill="#01F0D0" />
          <path
            d="M14 28 L20 18 L28 32 L34 22"
            stroke="#072635"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <text
            x="52"
            y="34"
            fontFamily="Manrope"
            fontWeight="800"
            fontSize="24"
            fill="#072635"
          >
            Tech.Care
          </text>
        </svg>
      </div>

      <ul className="navbar-menu" id="navbar-menu">
        {navItems.map((item) => (
          <li key={item.label}>
            <a
              href="#"
              className={`navbar-item ${item.active ? "navbar-item--active" : ""}`}
              id={`nav-${item.label.toLowerCase()}`}
            >
              <span className="material-icon">{getIcon(item.icon)}</span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="navbar-profile" id="navbar-profile">
        <img
          src="https://i.pravatar.cc/44?img=12"
          alt="Dr. Jose Simmons"
          className="navbar-profile-avatar"
        />
        <div className="navbar-profile-info">
          <span className="navbar-profile-name">Dr. Jose Simmons</span>
          <span className="navbar-profile-role">General Practitioner</span>
        </div>
        <div className="navbar-profile-divider"></div>
        <button
          className="navbar-icon-btn"
          id="settings-btn"
          aria-label="Settings"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"
              stroke="#072635"
              strokeWidth="1.5"
            />
            <path
              d="M16.167 10a6.167 6.167 0 01-.067.833l1.8 1.4a.433.433 0 01.1.55l-1.7 2.934a.433.433 0 01-.533.183l-2.117-.85a6.167 6.167 0 01-1.433.833l-.317 2.25a.417.417 0 01-.417.367h-3.4a.417.417 0 01-.416-.367l-.317-2.25a6.5 6.5 0 01-1.433-.833l-2.117.85a.417.417 0 01-.533-.183L2 12.783a.417.417 0 01.1-.55l1.8-1.4A6.3 6.3 0 013.833 10c0-.283.025-.558.067-.833l-1.8-1.4a.433.433 0 01-.1-.55l1.7-2.934a.433.433 0 01.533-.183l2.117.85a6.167 6.167 0 011.433-.833l.317-2.25A.417.417 0 018.517 1.5h3.4c.2 0 .375.15.416.367l.317 2.25c.525.217 1 .5 1.433.833l2.117-.85a.417.417 0 01.533.183L18.433 7.217a.417.417 0 01-.1.55l-1.8 1.4c.042.275.067.55.067.833z"
              stroke="#072635"
              strokeWidth="1.5"
            />
          </svg>
        </button>
        <button
          className="navbar-icon-btn"
          id="more-btn"
          aria-label="More options"
        >
          <svg width="4" height="18" viewBox="0 0 4 18" fill="none">
            <circle cx="2" cy="2" r="2" fill="#072635" />
            <circle cx="2" cy="9" r="2" fill="#072635" />
            <circle cx="2" cy="16" r="2" fill="#072635" />
          </svg>
        </button>
      </div>
    </nav>
  );
}

function getIcon(name: string): JSX.Element {
  switch (name) {
    case "home":
      return (
        <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
          <path
            d="M2.833 6.5L8.5 2.167 14.167 6.5V14.167a1.333 1.333 0 01-1.334 1.333H4.167a1.333 1.333 0 01-1.334-1.333V6.5z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "people":
      return (
        <svg width="18" height="17" viewBox="0 0 18 17" fill="none">
          <path
            d="M12.75 14.875v-1.417a2.833 2.833 0 00-2.833-2.833H5.083a2.833 2.833 0 00-2.833 2.833v1.417M9.208 7.792a2.833 2.833 0 100-5.667 2.833 2.833 0 000 5.667zM15.583 14.875v-1.417a2.833 2.833 0 00-2.125-2.742M12.042 2.216a2.833 2.833 0 010 5.484"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "calendar":
      return (
        <svg width="17" height="18" viewBox="0 0 17 18" fill="none">
          <rect
            x="2.125"
            y="3.375"
            width="12.75"
            height="12.75"
            rx="1.417"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M11.333 1.25v2.833M5.667 1.25v2.833M2.125 7.625h12.75"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "chat":
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path
            d="M15.75 8.583a5.83 5.83 0 01-.625 2.667 5.917 5.917 0 01-5.292 3.25 5.83 5.83 0 01-2.666-.625L2.25 15.25l1.375-4.917a5.83 5.83 0 01-.625-2.666A5.917 5.917 0 016.25 2.375a5.83 5.83 0 012.667-.625h.333a5.892 5.892 0 015.5 5.5v.333z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "credit_card":
      return (
        <svg width="18" height="16" viewBox="0 0 18 16" fill="none">
          <rect
            x="1.5"
            y="2"
            width="15"
            height="12"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M1.5 6.667h15" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    default:
      return <></>;
  }
}
