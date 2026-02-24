import { useEffect, useState } from "react";
import React from "react";
import Deposit from "./Deposit";
import Balance from "./Balance";
import Pin from "./Pin";

function App() {
  const [screen, setScreen] = useState("START"); // START, PIN, MENU, WITHDRAW
  const [balance, setBalance] = useState(() => {
  const saved = localStorage.getItem('account-balance');
  return saved ? Number(saved) : 2000;
});

  const [input, setInput] = useState('');
  const [pin,setPin]=useState('')
  const API_URL = 'http://localhost:1212/bank-balance'
  const [isLoading, setIsLoading] = useState(true)
  const [deposit,setDeposit] = useState()

  // useEffect(() => {
  //   const fetchItems = async () => {
  //     try {
  //       const response = await fetch(API_URL);
  //       if (!response.ok) throw Error("did not receive expected data");
  //       const listItems = await response.json();
  //       console.log(listItems);
  //       setBalance(listItems);
  //     } catch (err) {
  //       console.log(err.stack);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };
  //   (async () => await fetchItems())();
  // }, []);

  const withdraw = () => {
    const amountToWithdraw = Number(input);
    
    // Validation: Check for positive numbers and multiples of 10
    if (isNaN(amountToWithdraw) || amountToWithdraw <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    if (amountToWithdraw % 10 !== 0) {
      alert("Please enter a multiple of 10");
      return;
    }

    if (balance >= amountToWithdraw) {
      const newBalance = balance - amountToWithdraw;
      setBalance(newBalance);
      localStorage.setItem("account-balance", newBalance);
      setInput('');
      alert(`Successfully withdrawn $${amountToWithdraw}`);
    } else {
      alert("Insufficient funds");
    }
  };

  const handleDeposit = (amt) => {
    const localStored = localStorage.getItem('account-balance');
    const currentBalance = Number(localStored);
    const amountToDeposit = Number(amt);

    const newBalance = currentBalance + amountToDeposit;

    setBalance(newBalance);
    localStorage.setItem("account-balance", newBalance);
    
    setDeposit(0);
    alert(`You just credited your account with the sum of $${amountToDeposit}`);
  };

  

  return (
    <div className="atm-container">
      <div>
        <button onClick={() => setScreen("withdraw")}>WITHDRAW</button>
        <button onClick={() => setScreen("deposit")}>DEPOSIT</button>
        <button onClick={() => setScreen("check balance")}>
          CHECK BALANCE
        </button>
      </div>
      
      {screen === "withdraw" && (
        <Pin pin={pin} setPin={setPin} withdraw={withdraw} input={input} setInput={setInput} balance={balance} screen={screen} />
        
      )}
      {screen === "deposit" && <Pin pin={pin} setPin={setPin} withdraw={withdraw} input={input} setInput={setInput} balance={balance} screen={screen} handleDeposit={handleDeposit } setDeposit={setDeposit} deposit={deposit} />}
      {screen === "check balance" && <Balance balance={balance} />}
    </div>
  );
}
export default App;
