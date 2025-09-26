import { composeWithDevTools } from "@redux-devtools/extension";
import { taskReducer } from "./Reducer";
import { applyMiddleware, createStore} from 'redux';
import { thunk } from "redux-thunk";

const store = createStore(taskReducer,composeWithDevTools(applyMiddleware(thunk)));

export default store;