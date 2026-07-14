
import React, { useRef } from "react";

function Login() {

    const emailRef = useRef();
    const passwordRef = useRef();

    const login = () => {

        const email = emailRef.current.value;
        const password = passwordRef.current.value;

        alert(
            "Email : " + email + "\n" +
            "Password : " + password
        );

        console.log("Email :", email);
        console.log("Password :", password);
    };

    return (
        <>
            <div style={{ margin: "20px" }}>

                <h2>Uncontrolled Login Page</h2>

                <input
                    type="email"
                    placeholder="Email"
                    ref={emailRef}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Password"
                    ref={passwordRef}
                />

                <br /><br />

                <button onClick={login}>
                    Login
                </button>

            </div>
        </>
    );
}

export default Login;
