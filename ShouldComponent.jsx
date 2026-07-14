import React from "react";

class ShouldComponent extends React.Component{
    constructor(props){
        super(props)
        this.state={color:"Red"}
    }

    shouldComponentUpdate(){
        return true
    }

    changeColor=()=>{
        this.setState({color:"Orange"})
    }

    render(){
        return(
            <>
            <div>
                <h2>My Favorite Color is {this.state.color}</h2>
                <button type ="button" onClick ={this.changeColor}>Change Color</button>
            </div>
            </>
        )
    }

}

export default ShouldComponent