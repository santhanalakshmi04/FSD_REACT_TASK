import React from "react";

function TableArr(){
    const cities = ["Chennai","Trichy","Kannyakumari","Madurai"]
    return(
        <>
            <h2>Cities Names</h2>
            <table border ="1">
                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>Name</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        cities.map((cities,index)=>
                        <tr key ={index}>
                            <td>{index+1}</td>
                            <td>{cities}</td>
                        </tr>)
                    }
                </tbody>

            </table>
        </>
    )
}
export default TableArr