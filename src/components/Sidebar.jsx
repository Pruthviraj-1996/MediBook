import { NavLink } from 'react-router-dom'

const menu = [
  { label: 'Dashboard', to: '/', icon: '▣' },
  { label: 'Appointments', to: '/appointments', icon: '◫' },
  { label: 'Patients', to: '/patients', icon: '♙' },
  { label: 'Doctors', to: '/doctors', icon: '⚕' },
  { label: 'Laboratory', to: '/laboratory', icon: '🧪' },
  { label: 'Pharmacy', to: '/pharmacy', icon: '💊' },
  { label: 'Billing', to: '/billing', icon: '₹' },
  { label: 'Prescriptions', to: '/prescriptions', icon: '▤' },
  { label: 'Notifications', to: '/notifications', icon: '🔔' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">M</div>
        <div>
          <div className="brand-title">MedCore</div>
          <div className="brand-subtitle">Hospital Management</div>
        </div>
      </div>

      <div className="menu-heading">MAIN MENU</div>

      <nav className="sidebar-nav">
        {menu.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              isActive ? 'sidebar-link active' : 'sidebar-link'
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <NavLink
        to="/doctor-dashboard"
        className={({ isActive }) =>
          isActive
            ? 'sidebar-link active'
            : 'sidebar-link'
        }
      >
        <span className="sidebar-icon">🩺</span>
        <span>Doctor Dashboard</span>
      </NavLink>

      <div className="sidebar-spacer" />
      <NavLink
        to="/patient-portal"
        className={({ isActive }) =>
          isActive
            ? 'sidebar-link active'
            : 'sidebar-link'
        }
      >
        <span className="sidebar-icon">👤</span>
        <span>Patient Portal</span>
      </NavLink>

      <NavLink
        to="/settings"
        className={({ isActive }) =>
          isActive ? 'sidebar-link active' : 'sidebar-link'
        }
      >
        <span className="sidebar-icon">⚙</span>
        <span>Settings</span>
      </NavLink>

      <button className="sidebar-link sidebar-button" type="button">
        <span className="sidebar-icon">↪</span>
        <span>Logout</span>
      </button>
    </aside>
  )
}
