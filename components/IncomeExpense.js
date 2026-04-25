import React,{useContext} from 'react'
import "../App.css"
import { GlobalContext } from '../context/GlobalState'

const IncomeExpense = () => {

  const {transactions} = useContext(GlobalContext);

  const incomeArr = transactions.map(item => (item.amount>0) ? item.amount : 0);

  const expenseArr = transactions.map(item => (item.amount<0) ? item.amount : 0);

    const income = incomeArr.reduce((sum,num)=> sum+num,0);

    const expense = expenseArr.reduce((sum,num)=> sum+num,0);

  

  return (
    <div className='income-expense'>

        <div>

            <h3> Income </h3>
            <p> $: {income} </p>


        </div>

        <div>

            <h3>Expense</h3>
            <p> $: {expense} </p>

        </div>


    </div>
  )
}

export default IncomeExpense