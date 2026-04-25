import React,{useContext} from 'react'
import "../App.css";
import { GlobalContext } from '../context/GlobalState';

const Balance = () => {
  const {transactions} = useContext(GlobalContext);

  const totalArr = transactions.map(item => item.amount)

  const total = totalArr.reduce((sum,num) => sum + num,0)


  return (
   
    <div className='balance-container'>

        <h4>Current Balance</h4>
        <p className='balance'> $: {total} </p>


    </div>
  )
}

export default Balance