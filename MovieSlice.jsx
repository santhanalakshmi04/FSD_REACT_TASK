import React , {useState} from "react";

function MovieSlice(){

    const [movies,setMovies] = useState([
        "Leo","Kathi","Mersal","Master"
    ]);

    const removeMovie =(index) =>{
        const updatedMovies =[...movies];
        updatedMovies.splice(index,1)

        setMovies(updatedMovies);
    }
    return(
        <>
        <h2>Vijay Movie List</h2>
        {
            movies.map((movie,index)=>(
                <div key={index}>
                    {movie}

                    <button 
                        onClick={()=>removeMovie(index)}>Remove</button>
                </div>
            ))
        }
        </>
    )
}
export default MovieSlice