import React , {useState} from "react";

function RB(){
    const [deposit,setDeposit] = useState("");
    const [ rate,setRate] = useState("");
    const [months,setMonths] = useState("");
    const[totalDeposit,setTotalDeposit]=useState("")
    const[interest,setInterest] = useState("")
    const[maturity,setMaturity]=useState("")

    const handleCalculate = () => {

    if (deposit === "" || rate === "" || months === "") {
        alert("Please Fill All Fields");
        return;
    }

    let monthlyDeposit = parseFloat(deposit);
    let interestRate = parseFloat(rate);
    let totalMonths = parseInt(months);
    let total = monthlyDeposit * totalMonths;
    let interestAmount = (total * interestRate * totalMonths) / (100 * 12);
    let maturityAmount = total + interestAmount;

    setTotalDeposit(total.toFixed(2));
    setInterest(interestAmount.toFixed(2));
    setMaturity(maturityAmount.toFixed(2));

}

const handleReset = () => {

    setDeposit("");
    setRate("");
    setMonths("");
    setTotalDeposit("");
    setInterest("");
    setMaturity("");

}

    return(
        <>
        <div    
            style={{
            backgroundColor: "#FDCEDF",
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
        }}
        >
            <div
            style={{
                backgroundColor: "#F2BED1",
                width: "50%",
                padding: "30px",
                borderRadius: "15px",
                
            }}
            >
                <h1
                style={{
                    textAlign: "center",
                    color: "#006D77"
                }}
            >
                RD Calculator
            </h1>

            <label>Monthly Deposit</label>

            <input
                type="number"
                placeholder="Enter Monthly Deposit"
                value={deposit}
                onChange={(e) => setDeposit(e.target.value)}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginTop: "5px",
                    marginBottom: "15px",
                    borderRadius: "8px",
                    border: "1px solid gray",
                    boxSizing: "border-box"
                }}
            />

            <label>Interest Rate (%)</label>

            <input
                type="number"
                placeholder="Enter Interest Rate"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginTop: "5px",
                    marginBottom: "15px",
                    borderRadius: "8px",
                    border: "1px solid gray",
                    boxSizing: "border-box"
                }}
            />

            <label>Number of Months</label>

            <input
                type="number"
                placeholder="Enter Months"
                value={months}
                onChange={(e) => setMonths(e.target.value)}
                style={{
                    width: "100%",
                    padding: "10px",
                    marginTop: "5px",
                    marginBottom: "20px",
                    borderRadius: "8px",
                    border: "1px solid gray",
                    boxSizing: "border-box"
                }}
            />

             <div
                style={{
                    display: "flex",
                    justifyContent: "space-between"
                }}
            >
                <button onClick ={handleCalculate}
                    style={{
                        width: "45%",
                        padding: "10px",
                        backgroundColor: "green",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer"
                    }}
                >
                    Calculate
                </button>

                <button
                    style={{
                        width: "45%",
                        padding: "10px",
                        backgroundColor: "red",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer"
                    }}
                >
                    Reset
                </button>


            </div>

              <div
                style={{
                    marginTop: "25px",
                    textAlign: "center"
                }}
            >
                  <h3 style ={{color :"#006D77"}} >Total Deposit : ₹{totalDeposit}</h3>

                <h3 style ={{color :"#006D77"}}>Interest : ₹{interest}</h3>

                <h3 style ={{color :"#006D77"}}>Maturity Amount : ₹{maturity}</h3>
            </div>





            </div>

        </div>
        </>
    )
}
export default RB