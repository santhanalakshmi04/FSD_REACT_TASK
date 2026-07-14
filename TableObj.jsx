import React from "react";

function TableObj(){
    const Products =[
        {
            id : 101,
            product : "laptop",
            price : 60000,
            stock : 10
        },

        {
            id : 102,
            product : "Mobile",
            price : 25000,
            stock : 15
        },

        {
            id : 103,
            product : "KeyBorad",
            price : 1200,
            stock : 30
        },

        {
            id : 104,
            product : "Mouse",
            price : 800,
            stock : 45
        }
    ];
    return(
        <>
        <h2>Product details</h2>
        <table border = "1" cellSpacing ="4" cellPadding="4">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Stock</th>
                </tr>
            </thead>

            <tbody>
                {
                    Products.map((pro)=>
                        <tr key ={pro.id}>
                            <td>{pro.id}</td>
                            <td>{pro.product}</td>
                            <td>{pro.price}</td>
                            <td>{pro.stock}</td>
                        </tr>
                    )
                }
            </tbody>
        </table>
        </>
    )
}
export default TableObj