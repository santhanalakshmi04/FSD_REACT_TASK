import React from "react";

const BookArrow=(props)=>{
    return(
        <>
        <h3>Book Details</h3>
        <p>Book Name : {props.name}</p>
        <p>Author : {props.author}</p>
        <p>Price : {props.price}</p>
        </>
    )
}
export default BookArrow