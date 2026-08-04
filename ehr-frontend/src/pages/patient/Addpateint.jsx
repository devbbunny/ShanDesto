// import React, { useState } from "react";

// const AddPatient = ({ onAddPatient }) => {
//   const [patient, setPatient] = useState({
//     firstName: "",
//     lastName: "",
//     dateOfBirth: "",
//     gender: "",
//     phone: "",
//     email: "",
//     address: "",
//     emergencyContact: "",
//     bloodGroup: "",
//     allergies: "",
//     medications: "",
//     insuranceProvider: "",
//     insuranceNumber: "",
//     medicalRecordNumber: ""
//   });

//   const handleChange = (e) => {
//     setPatient({
//       ...patient,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     onAddPatient({
//       ...patient,
//       id: Date.now()
//     });

//     setPatient({
//       firstName: "",
//       lastName: "",
//       dateOfBirth: "",
//       gender: "",
//       phone: "",
//       email: "",
//       address: "",
//       emergencyContact: "",
//       bloodGroup: "",
//       allergies: "",
//       medications: "",
//       insuranceProvider: "",
//       insuranceNumber: "",
//       medicalRecordNumber: ""
//     });
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>Add Patient</h2>

//       <input
//         name="firstName"
//         placeholder="First Name"
//         value={patient.firstName}
//         onChange={handleChange}
//       />

//       <input
//         name="lastName"
//         placeholder="Last Name"
//         value={patient.lastName}
//         onChange={handleChange}
//       />

//       <input
//         type="date"
//         name="dateOfBirth"
//         value={patient.dateOfBirth}
//         onChange={handleChange}
//       />

//       <select
//         name="gender"
//         value={patient.gender}
//         onChange={handleChange}
//       >
//         <option value="">Gender</option>
//         <option>Male</option>
//         <option>Female</option>
//         <option>Other</option>
//       </select>

//       <input
//         name="phone"
//         placeholder="Phone"
//         value={patient.phone}
//         onChange={handleChange}
//       />

//       <input
//         name="email"
//         placeholder="Email"
//         value={patient.email}
//         onChange={handleChange}
//       />

//       <input
//         name="address"
//         placeholder="Address"
//         value={patient.address}
//         onChange={handleChange}
//       />

//       <input
//         name="emergencyContact"
//         placeholder="Emergency Contact"
//         value={patient.emergencyContact}
//         onChange={handleChange}
//       />

//       <input
//         name="bloodGroup"
//         placeholder="Blood Group"
//         value={patient.bloodGroup}
//         onChange={handleChange}
//       />

//       <input
//         name="allergies"
//         placeholder="Allergies"
//         value={patient.allergies}
//         onChange={handleChange}
//       />

//       <input
//         name="medications"
//         placeholder="Current Medications"
//         value={patient.medications}
//         onChange={handleChange}
//       />

//       <input
//         name="insuranceProvider"
//         placeholder="Insurance Provider"
//         value={patient.insuranceProvider}
//         onChange={handleChange}
//       />

//       <input
//         name="insuranceNumber"
//         placeholder="Insurance Number"
//         value={patient.insuranceNumber}
//         onChange={handleChange}
//       />

//       <input
//         name="medicalRecordNumber"
//         placeholder="MRN"
//         value={patient.medicalRecordNumber}
//         onChange={handleChange}
//       />

//       <button type="submit">Add Patient</button>
//     </form>
//   );
// };

// export default AddPatient;