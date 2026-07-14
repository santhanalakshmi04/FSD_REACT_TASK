import React ,{useState}from "react";

function BusSeatFunction(){
    const[seats,setSeats] = useState(40);

    return(
        <>
        <div>
            <h1>Bus Seat Booking</h1>
            <p>Available Seats : {seats}</p>
            <button onClick ={()=> setSeats(seats - 1)}>Book Seat</button>
        </div>
        </>
    )

}
export default BusSeatFunction