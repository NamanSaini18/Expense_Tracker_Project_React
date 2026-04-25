import './App.css';
import AddTranscation from './components/AddTranscation';
import Balance from './components/Balance';
import Header from './components/Header';
import IncomeExpense from './components/IncomeExpense';
import TransactionList from './components/TransactionList';
import { GlobalProvider } from './context/GlobalState';
import Count from './context/Count';

function App() {
  return (
    <div>
      
       <GlobalProvider>
         <Header/>
         <Balance/>
         <IncomeExpense/>
         <TransactionList/>
         <AddTranscation/>
       </GlobalProvider>
    </div>
  );
}

export default App;
