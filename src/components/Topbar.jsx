import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  patientsSeed,
  doctorsSeed,
  medicineSeed,
} from '../data/mockData'

const titles = {
  '/': ['Dashboard', 'Hospital overview and daily operations'],
  '/appointments': ['Appointments', 'Manage bookings, schedules and status'],
  '/patients': ['Patients', 'Search, register and manage patient records'],
  '/doctors': ['Doctors', 'Manage doctors, specialties and availability'],
  '/laboratory': ['Laboratory', 'Track tests, results and approvals'],
  '/pharmacy': ['Pharmacy', 'Manage medicines and inventory'],
  '/billing': ['Billing', 'Invoices, payments and outstanding balances'],
  '/prescriptions': ['Prescriptions', 'Create and manage patient prescriptions'],
  '/notifications': ['Notifications', 'Hospital events and workflow updates'],
  '/settings': ['Settings', 'Configure your hospital workspace'],
  '/doctor-dashboard': ['Doctor Dashboard', 'Clinical workflow and patient care'],
  '/patient-portal': ['Patient Portal', 'Patient self-service dashboard'],
}

function Topbar() {
  const location = useLocation()
  const [search, setSearch] = useState('')
  const [open, setOpen] = useState(false)

  const [title, subtitle] =
    titles[location.pathname] || titles['/']

  const query = search.toLowerCase().trim()

  const results = [
    ...patientsSeed
      .filter((item) =>
        item.name.toLowerCase().includes(query)
      )
      .slice(0, 4)
      .map((item) => ({
        type: 'Patient',
        name: item.name,
        link: `/patients/${item.id}`,
      })),

    ...doctorsSeed
      .filter((item) =>
        item.name.toLowerCase().includes(query)
      )
      .slice(0, 3)
      .map((item) => ({
        type: 'Doctor',
        name: item.name,
        link: '/doctors',
      })),

    ...medicineSeed
      .filter((item) =>
        item.name.toLowerCase().includes(query)
      )
      .slice(0, 3)
      .map((item) => ({
        type: 'Medicine',
        name: item.name,
        link: '/pharmacy',
      })),
  ]

  return (
    <header className="topbar">

      <div>
        <h1 className="page-title">
          {title}
        </h1>

        <p className="page-subtitle">
          {subtitle}
        </p>
      </div>

      <div className="topbar-right">

        <div className="global-search">

          <span>⌕</span>

          <input
            value={search}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setSearch(e.target.value)
              setOpen(true)
            }}
            placeholder="Search patients, doctors, medicines..."
          />

          {open && query && (
            <div className="search-results">

              {results.length > 0 ? (
                results.map((result, index) => (
                  <Link
                    key={`${result.type}-${index}`}
                    to={result.link}
                    className="search-result"
                    onClick={() => {
                      setSearch('')
                      setOpen(false)
                    }}
                  >
                    <span className="search-result-type">
                      {result.type}
                    </span>

                    <strong>
                      {result.name}
                    </strong>
                  </Link>
                ))
              ) : (
                <div className="search-empty">
                  No matching records found.
                </div>
              )}

            </div>
          )}

        </div>

        <Link
          to="/notifications"
          className="icon-button"
          aria-label="Notifications"
        >
          🔔
          <span className="notification-dot" />
        </Link>

        <div className="user-profile">

          <div className="avatar">
            A
          </div>

          <div>
            <div className="user-name">
              Admin
            </div>

            <div className="user-role">
              Hospital Administrator
            </div>
          </div>

        </div>

      </div>

    </header>
  )
}

export default Topbar