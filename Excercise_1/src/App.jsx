import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import {
  departments,
  initialAppointments,
  initialDoctors,
  initialPatients,
  managementSeedUser,
} from './data/hospitalData.js'
import AppointmentsPage from './pages/AppointmentsPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import DoctorsPage from './pages/DoctorsPage.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ManagementAppointmentsPage from './pages/ManagementAppointmentsPage.jsx'
import ManagementDashboardPage from './pages/ManagementDashboardPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import PatientDashboardPage from './pages/PatientDashboardPage.jsx'
import PatientDetailsPage from './pages/PatientDetailsPage.jsx'
import PatientsPage from './pages/PatientsPage.jsx'
import RegistrationPage from './pages/RegistrationPage.jsx'
import { readStorage, storageKeys, writeStorage } from './utils/storage.js'

const normalizeUser = (user) => {
  if (!user) {
    return null
  }

  const normalizedEmail = user.email?.trim().toLowerCase() ?? ''
  const isManagement = normalizedEmail === managementSeedUser.email

  return {
    ...user,
    email: normalizedEmail,
    role: isManagement ? 'management' : user.role ?? 'patient',
  }
}

const loadUsers = () => {
  const storedUsers = readStorage(storageKeys.users, [])
    .map(normalizeUser)
    .filter(Boolean)

  const patientUsers = storedUsers.filter(
    (user) => user.email !== managementSeedUser.email,
  )
  const nextUsers = [managementSeedUser, ...patientUsers]

  writeStorage(storageKeys.users, nextUsers)

  return nextUsers
}

const loadSession = () => {
  const storedSession = normalizeUser(readStorage(storageKeys.session, null))

  if (!storedSession) {
    return null
  }

  return storedSession.email === managementSeedUser.email
    ? managementSeedUser
    : storedSession
}

const loadDoctors = () => readStorage(storageKeys.doctors, initialDoctors)

const loadAppointments = () =>
  readStorage(storageKeys.appointments, initialAppointments)

const createPatientRecord = (user, appointments, index) => {
  const matchingAppointments = appointments
    .filter((appointment) => appointment.patientEmail === user.email)
    .sort((left, right) =>
      `${right.date}T${right.time}`.localeCompare(`${left.date}T${left.time}`),
    )

  const latestAppointment = matchingAppointments[0]

  return {
    id: `PAT-${String(800 + index)}`,
    name: user.fullName,
    age: user.age,
    email: user.email,
    phone: user.phone,
    gender: user.gender,
    condition: user.reason,
    doctor: latestAppointment?.doctorName ?? user.preferredDoctor,
    lastVisit: latestAppointment?.date ?? 'Awaiting first visit',
    status: latestAppointment ? 'Appointment booked' : 'New registration',
  }
}

function App() {
  const [users, setUsers] = useState(loadUsers)
  const [activeUser, setActiveUser] = useState(loadSession)
  const [doctorDirectory, setDoctorDirectory] = useState(loadDoctors)
  const [appointments, setAppointments] = useState(loadAppointments)

  const patientUsers = users.filter((user) => user.role === 'patient')
  const registeredPatients = patientUsers.map((user, index) =>
    createPatientRecord(user, appointments, index),
  )
  const patientRecords = [...registeredPatients, ...initialPatients]

  const activePatientAppointments =
    activeUser?.role === 'patient'
      ? appointments.filter(
          (appointment) => appointment.patientEmail === activeUser.email,
        )
      : []

  const activePatientRecord =
    activeUser?.role === 'patient'
      ? registeredPatients.find((record) => record.email === activeUser.email) ?? {
          id: activeUser.id,
          name: activeUser.fullName,
          age: activeUser.age,
          email: activeUser.email,
          phone: activeUser.phone,
          gender: activeUser.gender,
          condition: activeUser.reason,
          doctor: activeUser.preferredDoctor,
          lastVisit: 'Awaiting first visit',
          status: 'New registration',
        }
      : null

  const handleRegister = (formValues) => {
    const normalizedEmail = formValues.email.trim().toLowerCase()

    if (users.some((user) => user.email === normalizedEmail)) {
      return {
        success: false,
        message: 'An account with that email already exists.',
      }
    }

    const newUser = {
      ...formValues,
      email: normalizedEmail,
      fullName: formValues.fullName.trim(),
      phone: formValues.phone.trim(),
      reason: formValues.reason.trim(),
      preferredDoctor: formValues.preferredDoctor,
      id: `USR-${Date.now()}`,
      role: 'patient',
      createdAt: new Date().toISOString(),
    }

    const updatedUsers = [...users, newUser]
    setUsers(updatedUsers)
    writeStorage(storageKeys.users, updatedUsers)

    return {
      success: true,
      message: 'Registration successful.',
    }
  }

  const handleLogin = ({ email, password }, role) => {
    const normalizedEmail = email.trim().toLowerCase()
    const matchingUser = users.find(
      (user) => user.email === normalizedEmail && user.password === password,
    )

    if (!matchingUser) {
      return {
        success: false,
        message: 'Invalid email or password for this portal.',
      }
    }

    if (matchingUser.role !== role) {
      return {
        success: false,
        message:
          role === 'management'
            ? 'This account is registered under Patient Login.'
            : 'This account is registered under Hospital Management Login.',
      }
    }

    setActiveUser(matchingUser)
    writeStorage(storageKeys.session, matchingUser)

    return {
      success: true,
      message: `Welcome back, ${matchingUser.fullName}.`,
    }
  }

  const handleLogout = () => {
    setActiveUser(null)
    writeStorage(storageKeys.session, null)
  }

  const handleBookAppointment = (formValues) => {
    if (!activeUser || activeUser.role !== 'patient') {
      return {
        success: false,
        message: 'Patient login is required to book an appointment.',
      }
    }

    const selectedDoctor = doctorDirectory.find(
      (doctor) => doctor.name === formValues.doctorName,
    )

    const newAppointment = {
      ...formValues,
      id: `APT-${Date.now()}`,
      patientName: activeUser.fullName,
      patientEmail: activeUser.email,
      department: selectedDoctor?.specialty ?? formValues.department,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    }

    const updatedAppointments = [newAppointment, ...appointments]
    setAppointments(updatedAppointments)
    writeStorage(storageKeys.appointments, updatedAppointments)

    return {
      success: true,
      message: `Appointment booked with ${newAppointment.doctorName}.`,
    }
  }

  const handleAddDoctor = (formValues) => {
    const normalizedName = formValues.name.trim().toLowerCase()

    if (
      doctorDirectory.some(
        (doctor) => doctor.name.trim().toLowerCase() === normalizedName,
      )
    ) {
      return {
        success: false,
        message: 'A doctor with that name is already listed.',
      }
    }

    const newDoctor = {
      ...formValues,
      id: `DOC-${Date.now()}`,
      name: formValues.name.trim(),
      specialty: formValues.specialty,
      experience: formValues.experience.trim(),
      availability: formValues.availability.trim(),
      room: formValues.room.trim(),
      contact: formValues.contact.trim(),
    }

    const updatedDoctors = [newDoctor, ...doctorDirectory]
    setDoctorDirectory(updatedDoctors)
    writeStorage(storageKeys.doctors, updatedDoctors)

    return {
      success: true,
      message: `${newDoctor.name} was added to the doctor directory.`,
    }
  }

  return (
    <Routes>
      <Route
        element={
          <Layout activeUser={activeUser} onLogout={handleLogout} />
        }
      >
        <Route
          path="/"
          element={<HomePage />}
        />
        <Route path="/contact" element={<ContactPage />} />
        <Route
          path="/patient/register"
          element={
            <RegistrationPage
              doctors={doctorDirectory}
              loginPath="/patient/login"
              onRegister={handleRegister}
            />
          }
        />
        <Route
          path="/patient/login"
          element={
            <LoginPage
              activeUser={activeUser}
              onLogin={handleLogin}
              redirectPath="/patient/dashboard"
              role="patient"
            />
          }
        />
        <Route
          path="/management/login"
          element={
            <LoginPage
              activeUser={activeUser}
              onLogin={handleLogin}
              redirectPath="/management/dashboard"
              role="management"
            />
          }
        />

        <Route
          element={
            <ProtectedRoute
              activeUser={activeUser}
              allowedRole="patient"
              loginPath="/patient/login"
            />
          }
        >
          <Route
            path="/patient/dashboard"
            element={
              <PatientDashboardPage
                activeUser={activeUser}
                appointments={activePatientAppointments}
                doctors={doctorDirectory}
              />
            }
          />
          <Route
            path="/patient/details"
            element={
              <PatientDetailsPage
                activeUser={activeUser}
                appointments={activePatientAppointments}
                patientRecord={activePatientRecord}
              />
            }
          />
          <Route
            path="/patient/doctors"
            element={<DoctorsPage doctors={doctorDirectory} mode="patient" />}
          />
          <Route
            path="/patient/appointments"
            element={
              <AppointmentsPage
                activeUser={activeUser}
                appointments={activePatientAppointments}
                doctors={doctorDirectory}
                key={activeUser?.id ?? 'patient'}
                onBookAppointment={handleBookAppointment}
              />
            }
          />
        </Route>

        <Route
          element={
            <ProtectedRoute
              activeUser={activeUser}
              allowedRole="management"
              loginPath="/management/login"
            />
          }
        >
          <Route
            path="/management/dashboard"
            element={
              <ManagementDashboardPage
                appointments={appointments}
                doctors={doctorDirectory}
                patients={patientRecords}
                patientUsers={patientUsers}
              />
            }
          />
          <Route
            path="/management/patients"
            element={
              <PatientsPage
                appointments={appointments}
                patients={patientRecords}
                patientUsers={patientUsers}
              />
            }
          />
          <Route
            path="/management/doctors"
            element={
              <DoctorsPage
                departments={departments}
                doctors={doctorDirectory}
                mode="management"
                onAddDoctor={handleAddDoctor}
              />
            }
          />
          <Route
            path="/management/appointments"
            element={<ManagementAppointmentsPage appointments={appointments} />}
          />
        </Route>

        <Route path="/register" element={<Navigate replace to="/patient/register" />} />
        <Route path="/login" element={<Navigate replace to="/patient/login" />} />
        <Route
          path="/patient"
          element={
            <Navigate
              replace
              to={
                activeUser?.role === 'patient'
                  ? '/patient/dashboard'
                  : '/patient/login'
              }
            />
          }
        />
        <Route
          path="/management"
          element={
            <Navigate
              replace
              to={
                activeUser?.role === 'management'
                  ? '/management/dashboard'
                  : '/management/login'
              }
            />
          }
        />
        <Route
          path="/patients"
          element={
            <Navigate
              replace
              to={
                activeUser?.role === 'management'
                  ? '/management/patients'
                  : activeUser?.role === 'patient'
                    ? '/patient/details'
                    : '/patient/login'
              }
            />
          }
        />
        <Route
          path="/doctors"
          element={
            <Navigate
              replace
              to={
                activeUser?.role === 'management'
                  ? '/management/doctors'
                  : activeUser?.role === 'patient'
                    ? '/patient/doctors'
                    : '/patient/login'
              }
            />
          }
        />
        <Route
          path="/appointments"
          element={
            <Navigate
              replace
              to={
                activeUser?.role === 'management'
                  ? '/management/appointments'
                  : activeUser?.role === 'patient'
                    ? '/patient/appointments'
                    : '/patient/login'
              }
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
