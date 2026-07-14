import React , {useRef} from "react";

function Name(){
    const nameRef = useRef();

    const showName =()=>{
        alert(nameRef.current.value);
    };


    return(
        <>
        <div>
            <h2>Uncontrolled Component</h2>

            <input type ="text" placeholder ="Enter NAme" ref={nameRef}/>

            <br/><br/>

            <button onClick ={showName}>Show Name</button>

        </div>
        </>
    )
}
export default Name