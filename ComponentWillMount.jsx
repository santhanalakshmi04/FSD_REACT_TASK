import React from "react";

class ComponentWillMount extends React.Component{
    constructor(props){
        super(props)
        this.state ={message : "Welcome to Credo Systemz"}
    }

    ComponentWillMount(){
        this.state={message:"Credo "}
    }

    render(){
        return(
            <>
            <div>
                <h2>Update the state</h2>
                <h3>{this.state.message}</h3>
            </div>
            
            </>
        )
    }
    }
export default ComponentWillMount