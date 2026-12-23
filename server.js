const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let patients = [];
let doctors = [];
let appointments = [];
let bills = [];

// Patients API
app.get('/api/patients', (req, res) => res.json(patients));
app.post('/api/patients', (req, res) => {
    const patient = { id: Date.now(), ...req.body };
    patients.push(patient);
    res.status(201).json(patient);
});

// Doctors API
app.get('/api/doctors', (req, res) => res.json(doctors));
app.post('/api/doctors', (req, res) => {
    const doctor = { id: Date.now(), ...req.body };
    doctors.push(doctor);
    res.status(201).json(doctor);
});

// Appointments API
app.get('/api/appointments', (req, res) => res.json(appointments));
app.post('/api/appointments', (req, res) => {
    const appointment = { id: Date.now(), ...req.body };
    appointments.push(appointment);
    res.status(201).json(appointment);
});

// Billing API
app.get('/api/bills', (req, res) => res.json(bills));
app.post('/api/bills', (req, res) => {
    const bill = { id: Date.now(), ...req.body };
    bills.push(bill);
    res.status(201).json(bill);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

