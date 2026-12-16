import { legacy_createStore } from "redux";
import { reducerFunction } from "./reducer";
const initialState = {
  counter: 1,
};
export const store = legacy_createStore(reducerFunction, initialState);
