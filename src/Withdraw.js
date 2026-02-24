import React from 'react'
import { FaPlus } from "react-icons/fa";

const Withdraw = ({withdraw,input,setInput,balance}) => {
	return (
		<form onSubmit={(e) => { e.preventDefault(); withdraw()}
} >
			<p>{ balance}</p>
		  <label htmlFor="withdrawal">amount you want to withdraw:</label>
			<input type="number" name="withdraw" id="withdraw" value={input} onChange={(e) => setInput(e.target.value)} />
			<button type='submit' style={{width: "100px"}} ><FaPlus/></button>
	  </form>
  )
}

export default Withdraw