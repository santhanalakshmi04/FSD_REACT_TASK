import React , {useState} from "react";

function ParcelClick(){
    const [order,setOrder] = useState()

    const placeOrder =()=>{
        alert("Order Confirmed")
        return;
    }
    return(
        <>
        <h2>Restaurent</h2>
        <h3>{order}</h3>
        <button onClick ={placeOrder}>Order Now</button>
        </>
    )
}
export default ParcelClick