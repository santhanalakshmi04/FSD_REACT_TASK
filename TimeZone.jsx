import React, { useState } from "react";
import "./TimeZone.css"


function TimeZone() {
    const [time, setTime] = useState("");
    const [country, setCountry] = useState("India")

    const [result, setResult] = useState("")

    const handleConvert = () => {
        if (time === "") {
            alert("Please select a time")
            return;
        }

        let hours = parseInt(time.split(":")[0]);
        let minutes = time.split(":")[1];

        switch (country) {
            case "India":
                hours = hours + 0;
                break;

            case "Dubai":
                hours = hours - 2;
                break;

            case "London":
                hours = hours - 5;
                break;
            case "Tokyo":
                hours = hours + 3;
                break;
            case "Syndey":
                hours = hours + 4;
                break;
            default:
                hours = hours;
        }

        if (hours < 0) {
            hours = hours + 24;
        }
        if (hours >= 24) {
            hours = hours - 24;
        }

        setResult(`${hours.toString().padStart(2, "0")}:${minutes}`);

    }

    const handleReset = () => {

        setTime("");
        setCountry("India");
        setResult("");

    };
    return (

        <>
            <div className="container">
                <div className="card">
                    <h1>Time Zone Converter</h1>

                    <label>Current Time</label>

                    <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                    />

                    <label>Select Country</label>

                    <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                    >
                        <option>India</option>
                        <option>Dubai</option>
                        <option>Londan</option>
                        <option>Tokyo</option>
                        <option>Syndey</option>
                    </select>

                    <div className="button-group">
                        <button onClick={handleConvert}>Convert</button>
                        <button onClick={handleReset}>Reset</button>
                    </div>

                    <div className="result">
                        <h3>Converted Time : </h3>
                        <p>{result}</p>
                    </div>
                </div>
            </div>
        </>
    )
}
export default TimeZone