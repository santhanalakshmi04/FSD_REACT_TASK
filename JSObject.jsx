import React from "react";

function JSObject() {

    const cardStyle = {

        border: "2px solid black",

        padding: "20px",

        width: "300px",

        textAlign: "center"

    };

    const buttonStyle = {

        backgroundColor: "blue",

        color: "white",

        padding: "10px"

    };

    return (

        <>

            <div style={cardStyle}>

                <h2>Leo</h2>


                <button style={buttonStyle}>

                    Watch Trailer

                </button>

            </div>

        </>

    )

}

export default JSObject;