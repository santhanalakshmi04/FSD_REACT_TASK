import React ,{useState} from "react";

function MenuFilter(){

    const [foodMenu,setFoodMenu] = useState([
        "Pizza","Burger","Sandwich","Pasta"
    ]);

    const deleteItems = (FoodName)=>{
        const updatedItems = foodMenu.filter(
            (menu)=> menu !== FoodName
        );

        setFoodMenu(updatedItems);
    };
    return(
        <>
        <h2>Food Items</h2>
        {
            foodMenu.map((menu,index)=>(
                <div key ={index}>
                    {menu}

                    <button onClick={()=> deleteItems(menu)}>Remove</button>
                </div>
            ))
        }
        </>
    )
}
export default MenuFilter