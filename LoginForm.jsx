import React, {useState} from "react";
 
function LoginForm(){
    const [email, setEmail]=useState("")
    const [password, setPassword]=useState("")
 
    const login=()=>{
        alert("Login Successfull")
        console.log(email, password)
    }
 
    return(
        <>
        <div>
            <h2>Login Form</h2>
 
            <input type="email" placeholder="Email" value={email}
            onChange={(e)=>setEmail(e.target.value)}/>
            <br/><br/>
 
            <input type="password" placeholder="Password" value={password}
            onChange={(e)=>setPassword(e.target.value)}/>
 
            <br/><br/>
 
            <button onClick={login}>Login</button>
 
        </div>
        </>
    )
}
export default LoginForm
