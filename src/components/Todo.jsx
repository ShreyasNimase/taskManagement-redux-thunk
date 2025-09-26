import { useSelector, useDispatch } from "react-redux";
import {
  addTask,
  deleteTask,
  editTask,
  fetchTask,
} from "../Redux/actionCreators";
import "./Todo.css";
import { MdDelete, MdEdit } from "react-icons/md";
import { useState, useRef } from "react";

export default function Todo() {
  // Support both store shapes: state.tasks (array) or state.tasks.tasks (object shape)
  const tasks = useSelector((state) => state.tasks);
 

  const dispatch = useDispatch();

  const [inputValue, setInputValue] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const inputRef = useRef(null);

  const handleAddEditTask = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    if (isEdit && editingIndex !== null) {
      // dispatch(editTask(index, newData)) — matches actionCreator above
      dispatch(editTask(editingIndex, trimmed));
    } else {
      dispatch(addTask(trimmed));
    }

    // reset
    setInputValue("");
    setIsEdit(false);
    setEditingIndex(null);
    inputRef.current?.focus();
  };

  const handleDeleteTask = (index) => {
    dispatch(deleteTask(index));
    // optional: if deleting current editing item, reset edit mode
    if (isEdit && editingIndex === index) {
      setIsEdit(false);
      setEditingIndex(null);
      setInputValue("");
    }
  };

  const handleEdit = (index) => {
    setIsEdit(true);
    setEditingIndex(index);
    setInputValue(tasks[index] ?? "");
    inputRef.current?.focus();
  };

  const handleFetch = () => {
    dispatch(fetchTask());
  };

  return (
    <div className="container">
      <div className="todo-app">
        <h1>To-do App</h1>

        <div className="row">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAddEditTask();
            }}
          >
            <input
              ref={inputRef}
              type="text"
              id="input-box"
              placeholder="Enter task"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button type="submit" id="edit-save-btn">
              {isEdit ? <p>Save</p> : <p>Add Task</p>}
            </button>
            {isEdit && (
              <button
                type="button"
                onClick={() => {
                  setIsEdit(false);
                  setEditingIndex(null);
                  setInputValue("");
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </div>

        <button type="button" onClick={handleFetch} id="fetch-btn">
          Fetch Data
        </button>

        <ul id="list-container">
          {tasks.map((task, index) => (
            <li key={index+task}>
              <p>
                {index} : {task}
              </p>
              <span className="icons">
                <MdEdit id="edit-icon" onClick={() => handleEdit(index)} />
                <MdDelete
                  id="delete-icon"
                  onClick={() => handleDeleteTask(index)}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
