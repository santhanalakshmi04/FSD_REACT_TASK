import React from "react";

function Select(){
    const BloodGroup =["A+","A-","B+","B-","O+","O-","AB+","AB-"]

    return(
        <>
        <h2>Select Blood Group </h2>
        <select>
            {
                BloodGroup.map((blood,index)=>
                <option key={index} value ={blood}> {blood}
                     
                </option>)
            }
        </select>
        </>
    )
}
export default Select