import React from "react";

function OrderedList(){
    const Fruits =["Apple","Orange","Grapes","Mango","Grapes"]

    return(
        <>
            <h2>Name of Fruits</h2>
            <ul>
                {
                Fruits.map((fruit,index)=>
                    <li key = {index}>{fruit}</li>
            )
        }
            </ul>
        </>
    )
}
export default OrderedList