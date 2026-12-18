import {
  ADD,
  GET_TODO_SUCCESS,
  POST_TODO_SUCCESS,
  SUB,
  TODO_FAILURE,
  TODO_REQUEST,
} from "../actionType";
import { saveData } from "../utils/accessLocalStorage";

export const reducerFunction = (state = initialState, { type, payload }) => {
  switch (type) {
    case ADD:
      saveData("counter", state.counter + payload);
      return { ...state, counter: state.counter + payload };
    case SUB:
      saveData("counter", state.counter - payload);
      return { ...state, counter: state.counter - payload };

    case TODO_REQUEST:
      return { ...state, isLoading: true };
    case GET_TODO_SUCCESS:
      return { ...state, todo: payload, isLoading: false, isError: false };
    case TODO_FAILURE:
      return { ...state, isError: true };
    case POST_TODO_SUCCESS:
      return {
        ...state,
        isLoading: false,
        isError: false,
        todo: [...state.todo, payload],
      };
    default:
      return state;
  }
};
