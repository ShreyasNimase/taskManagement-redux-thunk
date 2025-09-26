import { ADD_TASK, DELETE_TASK, EDIT_TASK, FETCH_TASK } from "./actionCreators";

const initialState = { tasks: [] };

export const taskReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TASK: {
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };
    }
    case DELETE_TASK: {
      const updatedTasks = state.tasks.filter(
        (_, index) => index !== action.payload
      );
      return {
        ...state,
        tasks: updatedTasks,
      };
    }
    case EDIT_TASK: {
      const { index, newData } = action.payload;
      const updatedTasks = state.tasks.map((task, i) =>
        i === index ? newData : task
      );
      return {
        ...state,
        tasks: updatedTasks,
      };
    }
    case FETCH_TASK: {
      return {
        ...state,
        tasks: [...state.tasks, ...action.payload],
      };
    }
    default:
      return state;
  }
};
