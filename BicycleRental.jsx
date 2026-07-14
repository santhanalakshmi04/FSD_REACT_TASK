import React from "react";

class BicycleRental extends React.Component{
    constructor(){
        super();
        this.state ={cycles : 25}
    };

    bookCycle =()=>{
        this.setState({
            cycles : this.state.cycles -1
        });
    }

    render(){
        return(
            <>
            <h1>Bicycle Rental</h1>
            <p>Available Cycles : {this.state.cycles}</p>
            <button onClick ={this.bookCycle}>Book Cycles</button>
            </>
        )
    }
}
export default BicycleRental