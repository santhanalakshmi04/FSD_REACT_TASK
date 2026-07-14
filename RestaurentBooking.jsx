import React , {useState} from "react";
import "./RestaurentBooking.css";

function RestaurentBooking(){
    const[name,setName] = useState("")
    const [phone,setPhone]=useState("")
    const[date,setDate]=useState("")
    const[time,setTime] =useState("")
    const[guests,setGuests]=useState("")
    const[dining,setDining] = useState("Indoor")

    const [bookingStatus,setBookingStatus] = useState("")
    const[showResult,setShowResult] = useState(false)

    const handleBooking = ()=>{
        if(name ===""||phone===""||date===""||time===""){
            alert("Please fill all the fiels");
            return;
        }

        setBookingStatus("Table Reserved Successfully");
        setShowResult(true)
    }

    const handleReset = () => {
        setName("");
        setPhone("");
        setDate("");
        setTime("");
        setGuests("2");
        setDining("Indoor");
        setBookingStatus("");
        setShowResult(false);
    }


    return(
        <>
        <div className ="Res-container">
            <div className ="Res-card">
                <h1>Restaurent Table Booking</h1>

                <label>Customer Name</label>

                <input type ="text"
                        placeholder ="Enter Your Name"
                        value ={name}
                        onChange ={(e)=>setName(e.target.value)}/>

                <label>Phone Number</label>

                <input
                    type="tel"
                    placeholder="Enter Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />

                <label>Booking Date</label>

                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />

                <label>Booking Time</label>

                <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                />

                 <label>Number of Guests</label>

                <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                >
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5</option>
                    <option>6</option>
                </select>

                <label>Dining Area</label>

                <div className ="res-radio-grp">
                    <input type ="radio"
                            value ="Indoor"
                            checked ={dining==="Indoor"}
                            onChange={(e)=>setDinning(e.target.value)}/>

                            Indoor 
                     <input
                        type="radio"
                        value="Outdoor"
                        checked={dining === "Outdoor"}
                        onChange={(e) => setDining(e.target.value)}
                    />
                    Outdoor
                </div>

                  <div className="button-group">

                    <button onClick={handleBooking}>
                        Book Table
                    </button>

                    <button onClick={handleReset}>
                        Reset
                    </button>

                </div>

                {
                    showResult &&(
                        <div className ="res-result">
                            <h2>Booking Summary</h2>
                            <hr />

                            <p><strong>Name :</strong> {name}</p>
                            <p><strong>Phone :</strong> {phone}</p>
                            <p><strong>Date :</strong> {date}</p>
                            <p><strong>Time :</strong> {time}</p>
                            <p><strong>Guests :</strong> {guests}</p>
                            <p><strong>Dining :</strong> {dining}</p>
                            <h3>{bookingStatus}</h3>
                        </div>

                    )
                }

            </div>
        </div>
        </>
    )
}
export default RestaurentBooking