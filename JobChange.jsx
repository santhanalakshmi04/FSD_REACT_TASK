import React ,{useState} from "react";

function JobChange(){
    const [skill,setSkill] = useState("")
    return(
        <>
        <h2>Job Application</h2>
        <input type ="text"
            placeholder ="Enter Skills"
            onChange={(event)=>setSkill(event.target.value)}/>

            <h4>Your Skills :  {skill}</h4>
        </>
    )
}
export default JobChange