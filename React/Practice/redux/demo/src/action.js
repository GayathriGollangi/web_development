import {
  ADD,
  GET_TODO_SUCCESS,
  POST_TODO_SUCCESS,
  SUB,
  TODO_FAILURE,
  TODO_REQUEST,
} from "./actionType";

export const addFunction = (payload) => {
  return { type: ADD, payload: payload };
};
export const subFunction = (payload) => {
  return { type: SUB, payload: payload };
};

//todo

//loading
export const todoRequestAction = () => {
  return { type: TODO_REQUEST };
};

export const todoSuccessAction = (payload) => {
  return {
    type: GET_TODO_SUCCESS,
    payload: payload,
  };
};

export const todoFailureAction = () => {
  return {
    type: TODO_FAILURE,
  };
};

//post
export const todoPostRequestAction = () => {
  return { type: TODO_REQUEST };
};

export const todoPostSuccessAction = (payload) => {
  return {
    type: POST_TODO_SUCCESS,
    payload: payload,
  };
};

export const todoPostFailureAction = () => {
  return {
    type: TODO_FAILURE,
  };
};
