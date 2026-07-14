import React from "react";

function InlineCSS(){

    return(

        <>

        <div
            style={{
                border:"2px solid black",
                width:"300px",
                padding:"20px",
                
                borderRadius:"10px",
                textAlign:"center"
            }}
        >

            <h2 style={{color:"red"}}>

                 Leo

            </h2>

           

            <p>Action / Thriller</p>

            <button
                style={{
                    backgroundColor:"green",
                    color:"white",
                    border:"none",
                    padding:"10px"
                }}
            >

                Watch Trailer

            </button>

        </div>

        </>

    )

}

export default InlineCSS;