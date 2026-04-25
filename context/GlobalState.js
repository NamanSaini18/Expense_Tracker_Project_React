import React,{Children,createContext,useReducer} from 'react';
import AppReduce from './AppReduce';


const initialTransaction = {
    transactions: [
        {id: 1,text: "Salary",amount: 400},
        {id: 2,text: "Food",amount: -200},
        {id: 3,text: "Miscallenous",amount: 150},
        {id: 4,text: "Vasooli",amount: 500},
    ]
}


export const GlobalContext = createContext(initialTransaction)

//Provider Component
export const GlobalProvider = ({children}) => {


        const[state,dispatch] = useReducer(AppReduce,initialTransaction);

        //delete transactions

        const deleteTransactions = (id)=> {
            dispatch({
                type: "delete_transaction",
                payload: id
            })
        }


    return (<GlobalContext.Provider value={{

        transactions : state.transactions,deleteTransactions

    }}>
    
    {children}
    
    </GlobalContext.Provider>
    )
}