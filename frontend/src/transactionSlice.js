import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const API = "http://localhost:5000/api/transactions";

export const fetchTransactions = createAsyncThunk("transactions/fetch", async () => {
  const res = await axios.get(API);
  return res.data;
});
export const addTransaction = createAsyncThunk("transactions/add", async (data) => {
  const res = await axios.post(API, data);
  return res.data;
});
export const deleteTransaction = createAsyncThunk("transactions/delete", async (id) => {
  await axios.delete(`${API}/${id}`);
  return id;
});

const slice = createSlice({
  name: "transactions",
  initialState: { list: [] },
  extraReducers: (b) => {
    b.addCase(fetchTransactions.fulfilled, (s, a) => { s.list = a.payload; })
     .addCase(addTransaction.fulfilled, (s, a) => { s.list.unshift(a.payload); })
     .addCase(deleteTransaction.fulfilled, (s, a) => { s.list = s.list.filter(t => t._id !== a.payload); });
  },
});
export default slice.reducer;
