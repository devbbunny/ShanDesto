import React, { useState } from "react";
// import HeaderBar from "../../components/header/header";
// import AddPatient from "./Addpateint";
// import PatientList from "./patientlist";
import { usePageTitle } from "../../context/PageTitleContext";

const PatientScreen = () =>{
    const { setTitle } = usePageTitle();
  useEffect(() => {
    setTitle('Patients Demographics');
    return () => setTitle('');
  }, [setTitle]);
    const [pateints, setPatients] =  useState([]);

    const addPatient = (patient) => {
        setPatients((prev) => [...prev, patient]);
      };

    //   const HeaderData = [
    //     heading="Patient Demograhpic"

    //   ]
    
    return(
        // <div> 
        //     <AddPatient/>
        //     <PatientList/>
        // </div>


       
        <div>
            patinet data
        </div>
    );
};

export default PatientScreen;

