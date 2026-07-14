import React from "react";

class StudentClass extends React.Component{
    render(){
        return(
            <>
                <h2>Student Details</h2>
                <p>Name : {this.props.name}</p>
                <p>Department : {this.props.department}</p>
                <p>CGPA : {this.props.cgpa}</p>
            </>
        )
    }
}
export default StudentClass