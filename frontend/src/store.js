import { configureStore } from "@reduxjs/toolkit";
import transactions from "./transactionSlice";
export default configureStore({ reducer: { transactions } });
