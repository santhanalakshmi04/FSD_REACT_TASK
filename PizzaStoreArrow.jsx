import React ,{useState} from "react";

const PizzaStoreArrow=()=>{
    const[pizza,setPizza] = useState(50);

    return(
        <>
        <h2>Pizza Store</h2>
        <p>Available Pizza : {pizza}</p>
        <button onClick ={()=>setPizza(pizza-1)}>Ordered Pizza</button>
        </>
    )
}
export default PizzaStoreArrow