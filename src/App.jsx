import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import Layout from './components/Layout'

import Dashboard from './pages/Dashboard'
import DoctorDashboard from './pages/DoctorDashboard'
import Appointments from './pages/Appointments'
import Patients from './pages/Patients'
import PatientDetails from './pages/PatientDetails'
import Doctors from './pages/Doctors'
import Laboratory from './pages/Laboratory'
import Pharmacy from './pages/Pharmacy'
import Billing from './pages/Billing'
import Prescriptions from './pages/Prescriptions'
import PatientPortal from './pages/PatientPortal'
import Settings from './pages/Settings'
import Login from './pages/Login'
import Notifications from './pages/Notifications'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<Login />} />

        <Route element={<Layout />}>

          <Route path="/" element={<Dashboard />} />

          <Route
            path="/doctor-dashboard"
            element={<DoctorDashboard />}
          />

          <Route
            path="/patient-portal"
            element={<PatientPortal />}
          />

          <Route
            path="/appointments"
            element={<Appointments />}
          />

          <Route
            path="/patients"
            element={<Patients />}
          />

          <Route
            path="/patients/:id"
            element={<PatientDetails />}
          />

          <Route
            path="/doctors"
            element={<Doctors />}
          />

          <Route
            path="/laboratory"
            element={<Laboratory />}
          />

          <Route
            path="/pharmacy"
            element={<Pharmacy />}
          />

          <Route
            path="/billing"
            element={<Billing />}
          />

          <Route
            path="/prescriptions"
            element={<Prescriptions />}

          />
          <Route
            path="/notifications"
            element={<Notifications />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

        </Route>

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App