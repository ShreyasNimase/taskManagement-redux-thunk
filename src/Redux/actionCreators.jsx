
export const ADD_TASK = "task/add";
export const DELETE_TASK = "task/delete";
export const FETCH_TASK = "task/fetch";
export const EDIT_TASK = "task/edit";

const addTask =(data)=>{
    return {type:ADD_TASK, payload: data};
}
const deleteTask = (id) => {
  return { type: DELETE_TASK, payload: id };
};

const editTask = (index, newData) => ({
  type: EDIT_TASK,
  payload: { index, newData },
});


const fetchTask = ()=>{
    return async (dispatch) => {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/todos?_limit=3"
        );
        const tasks = await res.json();

        dispatch({
          type: FETCH_TASK,
          payload: tasks.map((task) => task.title),
        });
      } catch (error) {
        console.log(error);
      }
    };
}
export {addTask,deleteTask,fetchTask,editTask};