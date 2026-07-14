import React from "react";

class ComponentDidMount extends React.Component{
    constructor(props){
        super(props)
        this.state={color:"Orange"}

    }

    componentDidMount(){
        setTimeout(()=>{
            this.setState({color:"Red"})
        },5000)
    }

    render(){
        return(
            <h1>My Favorite Color is {this.state.color}</h1>
        )
    }

}

export default ComponentDidMount