import React,{useState,createContext,useContext} from 'react';
const expenseContext=createContext();

  function ExpenseTracker() {
    const [amount, setAmount] = useState(0);
    const [category, setCategory] = useState("");
    const [expenses, setExpenses] = useState([]);
    const [total, setTotal] = useState(0);

    const addExpense = () => {
      const numAmount = Number(amount); 
      if (!category || numAmount <= 0) return; 

      const newExpense = { amount: numAmount, category };
      setExpenses([...expenses, newExpense]);
      setTotal(total + numAmount);

      setAmount(0);
      setCategory("");
    };

    const totalByCategory = (categoryName) => {
      return expenses
        .filter((e) => e.category.toLowerCase() === categoryName.toLowerCase())
        .reduce((sum, e) => sum + e.amount, 0);
    };
    const foodTotal = totalByCategory("food");
    const travelTotal = totalByCategory("travel");
    const shoppingTotal = totalByCategory("shopping");
    const maxTotal = Math.max(foodTotal, travelTotal, shoppingTotal);
    const highestCategory =
  total === 0
    ? null
    : maxTotal === foodTotal
    ? "Food"
    : maxTotal === travelTotal
    ? "Travel"
    : "Shopping";


    useEffect(()=>{
      localStorage.setItem("expenses",JSON.stringify(expenses));
    },[expenses])

    return (
      <>
        <h2>Expense Tracker</h2>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
        />
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category"
        />
        <button onClick={addExpense}>Submit</button>

        <h3>Total Spent: {total}</h3>

        <h4>Category Totals:</h4>
        <p>Food: {foodTotal}</p>
        <p>Travel: {travelTotal}</p>
        <p>Shopping: {shoppingTotal}</p>

        <h4>All Expenses:</h4>
        <ul>
          {expenses.map((e, i) => (
            <li key={i}>
              {e.category}: {e.amount}
            </li>
          ))}
        </ul>
        <h5>highest:{highestCategory && <p>{highestCategory}</p>}</h5>

      </>
    );
  }

function App(){
  return <ExpenseTracker />
}

export default App