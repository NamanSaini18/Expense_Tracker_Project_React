import { GlobalContext } from "./GlobalState"

export default function AppReduce(state,action){

    switch(action.type){

        case "delete_transaction" : 
        return {...state,...state.transaction.filter()}

        default : 
        return state

    }


}