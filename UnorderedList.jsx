import React from "react";

function UnorderedList(){
    const Fruits =["Apple","Orange","Grapes","Mango","Grapes"]

    return(
        <>
            <h2>Name of Fruits</h2>
            <ol>
                {
                Fruits.map((fruit,index)=>
                    <li key = {index}>{fruit}</li>
            )
        }
            </ol>
        </>
    )
}
export default UnorderedList