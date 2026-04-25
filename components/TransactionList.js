import React,{useContext} from 'react'
import "../App.css"
import { GlobalContext } from '../context/GlobalState'

const TransactionList = () => {


      const {transactions,deletetransactions} = useContext(GlobalContext)

      console.log(GlobalContext);

  return (
    <div className='list'>


        <h4> History </h4>

        <hr className='black-line'></hr>
        
        <ul>
            {
              transactions.map(item => <li>{item.text}<span>
              $: {item.amount} </span> <button> X </button> </li>)
            }

        </ul>
        
        
    </div>
  )
}

export default TransactionList