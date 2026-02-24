import React from 'react'

const Deposit = ({deposit,setDeposit,handleDeposit,balance}) => {
  return (
    <div>
      <form onSubmit={(e) => { e.preventDefault(); handleDeposit(deposit) }}>
        <label>Amount you want to deposit:</label>
        <input type="number" name="deposit-amount" id="deposit-amount" value={deposit} onChange={(e) => setDeposit(e.target.valueAsNumber)} />
        <button type='submit'>submit</button>
      </form>
      {`Your Balance is $${balance}`}
  </div>
  )
}

export default Deposit