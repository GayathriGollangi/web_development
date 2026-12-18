import { legacy_createStore } from "redux";
import { reducerFunction } from "./reducer";
import { loadData } from "../utils/accessLocalStorage";
const initialState = {
  counter: loadData("counter") || 1,
  todo: [],
  isLoading: false,
  isError: false,
};
export const store = legacy_createStore(reducerFunction, initialState);
