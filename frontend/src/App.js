import React, { useState, useEffect } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import store from "./store";
import { fetchTransactions, addTransaction, deleteTransaction } from "./transactionSlice";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

function AppContent() {
  const dispatch = useDispatch();
  const { list } = useSelector(s => s.transactions);
  const [form, setForm] = useState({ type: "expense", amount: "", category: "", description: "" });

  useEffect(() => { dispatch(fetchTransactions()); }, [dispatch]);

  const income = list.filter(i => i.type === "income").reduce((a, b) => a + b.amount, 0);
  const expense = list.filter(i => i.type === "expense").reduce((a, b) => a + b.amount, 0);

  const data = { labels: ["Income", "Expense"], datasets: [{ data: [income, expense], backgroundColor: ["#16a34a", "#dc2626"] }] };

  const submit = (e) => {
    e.preventDefault();
    if (!form.amount) return alert("Enter amount");
    dispatch(addTransaction({ ...form, amount: Number(form.amount) }));
    setForm({ type: "expense", amount: "", category: "", description: "" });
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold text-center mb-4">💰 Expense Tracker</h1>

      <div className="bg-white p-4 rounded shadow mb-4">
        <Pie data={data} />
      </div>

      <form onSubmit={submit} className="bg-gray-100 p-4 rounded mb-4">
        <div className="flex gap-2 mb-2">
          <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="border p-2 rounded">
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <input value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} type="number" placeholder="Amount" className="border p-2 rounded flex-1" />
        </div>
        <input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} placeholder="Category" className="border p-2 rounded w-full mb-2" />
        <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Description" className="border p-2 rounded w-full mb-2" />
        <button className="bg-blue-500 text-white px-4 py-2 rounded w-full">Add</button>
      </form>

      <div>
        {list.map(t => (
          <div key={t._id} className="flex justify-between items-center p-2 border-b">
            <div>
              <p className="font-semibold">{t.category} ({t.type})</p>
              <p className="text-sm text-gray-600">₹{t.amount} — {t.description}</p>
            </div>
            <button onClick={() => dispatch(deleteTransaction(t._id))} className="text-red-500">✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return <Provider store={store}><AppContent /></Provider>;
}
