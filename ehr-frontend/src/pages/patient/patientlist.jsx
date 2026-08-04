// import React from "react";

// const PatientList = ({ patients }) => {
//   return (
//     <div>
//       <h2>Patients</h2>

//       {patients.map((patient) => (
//         <div
//           key={patient.id}
//           style={{
//             border: "1px solid #ddd",
//             marginBottom: 20,
//             padding: 15,
//             borderRadius: 8
//           }}
//         >
//           <h3>
//             {patient.firstName} {patient.lastName}
//           </h3>

//           <p><strong>MRN:</strong> {patient.medicalRecordNumber}</p>
//           <p><strong>DOB:</strong> {patient.dateOfBirth}</p>
//           <p><strong>Gender:</strong> {patient.gender}</p>
//           <p><strong>Phone:</strong> {patient.phone}</p>
//           <p><strong>Email:</strong> {patient.email}</p>
//           <p><strong>Address:</strong> {patient.address}</p>
//           <p><strong>Blood Group:</strong> {patient.bloodGroup}</p>
//           <p><strong>Allergies:</strong> {patient.allergies}</p>
//           <p><strong>Medications:</strong> {patient.medications}</p>
//           <p><strong>Insurance:</strong> {patient.insuranceProvider}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default PatientList;