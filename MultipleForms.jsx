import React from "react";

function MultipleForms() {

    return (

        <>
            <h2>Event Registration Form</h2>

            <form>

             
                <label>Full Name</label>
                <br />
                <input
                    type="text"
                    placeholder="Enter your full name"
                />

                <br /><br />

               
                <label>Age</label>
                <br />
                <input
                    type="number"
                    placeholder="Enter your age"
                />

                <br /><br />

                
                <label>Email</label>
                <br />
                <input
                    type="email"
                    placeholder="Enter your email"
                />

                <br /><br />

                
                <label>Password</label>
                <br />
                <input
                    type="password"
                    placeholder="Enter your password"
                />

                <br /><br />

            
                <label>Gender</label>
                <br />

                <input
                    type="radio"
                    name="gender"
                />
                Male

                <br />

                <input
                    type="radio"
                    name="gender"
                />
                Female

                <br /><br />

               
                <label>Skills</label>

                <br />

                <input type="checkbox" />
                Java

                <br />

                <input type="checkbox" />
                Python

                <br />

                <input type="checkbox" />
                React

                <br />

                <input type="checkbox" />
                SQL

                <br /><br />

                
                <label>City</label>

                <br />

                <select>

                    <option>Chennai</option>

                    <option>Madurai</option>

                    <option>Coimbatore</option>

                    <option>Trichy</option>

                </select>

                <br /><br />

              

                <label>About Yourself</label>

                <br />

                <textarea
                    rows="5"
                    cols="30"
                    placeholder="Tell something about yourself"
                />

                <br /><br />

                <button>
                    Register
                </button>

            </form>

        </>

    );

}

export default MultipleForms;