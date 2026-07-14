import React, { useState } from "react";

function ContactFormSubmit() {

    const [name, setName] = useState("");

    const handleSubmit = (event) => {

        event.preventDefault();

        alert("Thank You" + name);

    };

    return (

        <form onSubmit={handleSubmit}>

            <h2>Contact Form</h2>

            <input
                type="text"
                placeholder="Enter Name"
                onChange={(e) => setName(e.target.value)}
            />

            <br /><br />

            <button type="submit">
                submit
            </button>

        </form>

    );

}

export default ContactFormSubmit;