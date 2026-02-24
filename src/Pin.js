import React from "react";
import { FaPlus } from "react-icons/fa";
import Withdraw from "./Withdraw";
import Deposit from "./Deposit";

const Pin = ({ pin, setPin, withdraw, input, setInput, balance,screen,handleDeposit,setDeposit,deposit }) => {
  const handlePin = () => {
    if (pin === "admin123") {
      if (screen === 'withdraw') {
        screen='with'
      }
      else if (screen==='deposit') {
        screen='dep'
      }
    }
    
  };
  return (
    <div>
    <form onSubmit={(e) => {
      e.preventDefault(); 
    }
}>
      <label>Input Your Pin:</label>
      <input
        type="text"
        name="pin"
        id="pin"
        value={pin}
        onChange={(e) => setPin(e.target.value)}
      />
      <button type="submit" onClick={handlePin()}>
        <FaPlus />
      </button>
   
      </form>
      {screen === 'with' ? <Withdraw setInput={setInput} withdraw={withdraw} input={input} balance={balance} /> : console.log('wrong inputted pin')}
      {screen === 'dep' ? <Deposit handleDeposit={handleDeposit} deposit={deposit} setDeposit={ setDeposit} balance={balance}/>:null}
    </div>
  );
};

export default Pin;
