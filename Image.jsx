import React from "react";
import pizza from "../../assets/Img1.jpg";
import burger from "../../assets/img2.jpeg";


function Image(){

    return(
        <>
            <h1>Food Menu</h1>

            <div>
                <img 
                    src={pizza} 
                    alt="Pizza"
                    width="200px"
                />

                <h3>Cheese Pizza</h3>
                <p>Price: ₹250</p>
            </div>


            <div>
                <img 
                    src={burger} 
                    alt="Burger"
                    width="200px"
                />

                <h3>Veg Burger</h3>
                <p>Price: ₹120</p>
            </div>

        </>
    )
}

export default Image;