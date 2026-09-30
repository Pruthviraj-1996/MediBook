export const dashboardStats = [
  { label: 'Total Patients', value: '1,248', note: '+12% this month', tone: 'blue', icon: '👥' },
  { label: 'Doctors', value: '86', note: '+4 new doctors', tone: 'violet', icon: '🩺' },
  { label: 'Appointments', value: '342', note: 'Today', tone: 'green', icon: '📅' },
  { label: 'Pending Labs', value: '18', note: 'Needs attention', tone: 'amber', icon: '🧪' },
]

export const appointmentsSeed = [
  { id: 1, time: '09:00 AM', patient: 'John Doe', doctor: 'Dr. Smith', department: 'General Medicine', status: 'Confirmed', type: 'Consultation' },
  { id: 2, time: '10:30 AM', patient: 'Priya Sharma', doctor: 'Dr. Kumar', department: 'Cardiology', status: 'Pending', type: 'Follow-up' },
  { id: 3, time: '11:30 AM', patient: 'Rahul Singh', doctor: 'Dr. Patel', department: 'Orthopedics', status: 'Confirmed', type: 'Consultation' },
  { id: 4, time: '01:00 PM', patient: 'Ananya Reddy', doctor: 'Dr. Rao', department: 'Dermatology', status: 'Pending', type: 'Consultation' },
  { id: 5, time: '02:30 PM', patient: 'Vikram Joshi', doctor: 'Dr. Mehta', department: 'Pediatrics', status: 'Completed', type: 'Follow-up' },
  { id: 6, time: '04:00 PM', patient: 'Neha Kapoor', doctor: 'Dr. Iyer', department: 'ENT', status: 'Confirmed', type: 'Consultation' },
]

export const patientsSeed = [
  { id: 'P-1001', name: 'John Doe', age: 42, gender: 'Male', phone: '98765 12001', department: 'General Medicine', blood: 'O+', status: 'Active' },
  { id: 'P-1002', name: 'Priya Sharma', age: 35, gender: 'Female', phone: '98765 12002', department: 'Cardiology', blood: 'B+', status: 'Active' },
  { id: 'P-1003', name: 'Rahul Singh', age: 51, gender: 'Male', phone: '98765 12003', department: 'Orthopedics', blood: 'A+', status: 'Active' },
  { id: 'P-1004', name: 'Ananya Reddy', age: 28, gender: 'Female', phone: '98765 12004', department: 'Dermatology', blood: 'AB+', status: 'Active' },
  { id: 'P-1005', name: 'Vikram Joshi', age: 63, gender: 'Male', phone: '98765 12005', department: 'Pediatrics', blood: 'O-', status: 'Inactive' },
  { id: 'P-1006', name: 'Neha Kapoor', age: 31, gender: 'Female', phone: '98765 12006', department: 'ENT', blood: 'B-', status: 'Active' },
  { id: 'P-1007', name: 'Arjun Rao', age: 46, gender: 'Male', phone: '98765 12007', department: 'Cardiology', blood: 'A-', status: 'Active' },
  { id: 'P-1008', name: 'Sneha Patel', age: 39, gender: 'Female', phone: '98765 12008', department: 'General Medicine', blood: 'O+', status: 'Active' },
]

export const doctorsSeed = [
  { id: 'D-101', name: 'Dr. Arun Smith', specialty: 'General Medicine', experience: '12 yrs', patients: 184, status: 'Available' },
  { id: 'D-102', name: 'Dr. Kavya Kumar', specialty: 'Cardiology', experience: '10 yrs', patients: 156, status: 'Available' },
  { id: 'D-103', name: 'Dr. Rakesh Patel', specialty: 'Orthopedics', experience: '14 yrs', patients: 143, status: 'In Surgery' },
  { id: 'D-104', name: 'Dr. Priya Rao', specialty: 'Dermatology', experience: '8 yrs', patients: 98, status: 'Available' },
  { id: 'D-105', name: 'Dr. Meera Mehta', specialty: 'Pediatrics', experience: '9 yrs', patients: 121, status: 'On Leave' },
  { id: 'D-106', name: 'Dr. Vikram Iyer', specialty: 'ENT', experience: '11 yrs', patients: 112, status: 'Available' },
]

export const labSeed = [
  { id: 'LAB-501', patient: 'John Doe', test: 'Complete Blood Count', doctor: 'Dr. Smith', date: '23 Sep 2026', status: 'Approved' },
  { id: 'LAB-502', patient: 'Priya Sharma', test: 'Lipid Profile', doctor: 'Dr. Kumar', date: '23 Sep 2026', status: 'Pending' },
  { id: 'LAB-503', patient: 'Rahul Singh', test: 'X-Ray Knee', doctor: 'Dr. Patel', date: '22 Sep 2026', status: 'Approved' },
  { id: 'LAB-504', patient: 'Ananya Reddy', test: 'Thyroid Panel', doctor: 'Dr. Rao', date: '22 Sep 2026', status: 'Processing' },
  { id: 'LAB-505', patient: 'Neha Kapoor', test: 'Vitamin D', doctor: 'Dr. Iyer', date: '21 Sep 2026', status: 'Pending' },
]

export const medicineSeed = [
  { id: 'MED-301', name: 'Paracetamol 500mg', category: 'Analgesic', stock: 420, reorder: 100, expiry: 'Aug 2027', status: 'In Stock' },
  { id: 'MED-302', name: 'Amoxicillin 500mg', category: 'Antibiotic', stock: 84, reorder: 100, expiry: 'May 2027', status: 'Low Stock' },
  { id: 'MED-303', name: 'Metformin 500mg', category: 'Diabetes', stock: 230, reorder: 80, expiry: 'Jan 2028', status: 'In Stock' },
  { id: 'MED-304', name: 'Atorvastatin 20mg', category: 'Cholesterol', stock: 62, reorder: 70, expiry: 'Dec 2027', status: 'Low Stock' },
  { id: 'MED-305', name: 'Azithromycin 250mg', category: 'Antibiotic', stock: 115, reorder: 60, expiry: 'Apr 2027', status: 'In Stock' },
]

export const invoiceSeed = [
  { id: 'INV-9001', patient: 'John Doe', service: 'Consultation + Lab', amount: 1450, date: '23 Sep 2026', status: 'Paid' },
  { id: 'INV-9002', patient: 'Priya Sharma', service: 'Cardiology Consultation', amount: 1800, date: '23 Sep 2026', status: 'Pending' },
  { id: 'INV-9003', patient: 'Rahul Singh', service: 'Orthopedics + X-Ray', amount: 2650, date: '22 Sep 2026', status: 'Paid' },
  { id: 'INV-9004', patient: 'Ananya Reddy', service: 'Dermatology Consultation', amount: 1200, date: '22 Sep 2026', status: 'Overdue' },
  { id: 'INV-9005', patient: 'Neha Kapoor', service: 'ENT Consultation', amount: 950, date: '21 Sep 2026', status: 'Pending' },
]

export const appointmentTrend = [
  { day: 'Mon', count: 44 },
  { day: 'Tue', count: 52 },
  { day: 'Wed', count: 46 },
  { day: 'Thu', count: 61 },
  { day: 'Fri', count: 55 },
  { day: 'Sat', count: 39 },
  { day: 'Sun', count: 22 },
]

export const departmentOccupancy = [
  { name: 'Emergency', value: 82 },
  { name: 'Cardiology', value: 64 },
  { name: 'Orthopedics', value: 48 },
  { name: 'General Medicine', value: 71 },
]

export const activities = [
  { title: 'New patient registered', detail: 'John Doe', time: '10 minutes ago' },
  { title: 'Lab report approved', detail: 'Blood Test', time: '25 minutes ago' },
  { title: 'Prescription created', detail: 'Dr. Kumar', time: '40 minutes ago' },
  { title: 'Appointment completed', detail: 'Ananya Reddy', time: '1 hour ago' },
]
