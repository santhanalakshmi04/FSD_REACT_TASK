import React from "react";

function MovieFunction(props){
    return(
        <>
        <h2>Movie Details</h2>
        <p>Movie Name : {props.title}</p>
        <p>Hero : {props.hero}</p>
        <p>Director: {props.director}</p>
        </>
    )
}
export default MovieFunction