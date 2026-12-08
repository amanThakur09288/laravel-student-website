import { configureStore } from "@reduxjs/toolkit";
import batchReducer from "../redux/slices/batchSlice";
import courseReducer from "../redux/slices/courseSlice";
import quizReducer from "../redux/slices/quizSlice";
import studentAuthReducer from "../redux/slices/studentAuthSlice";
export default configureStore({reducer:{batches:batchReducer,courses:courseReducer,quiz:quizReducer,studentAuth:studentAuthReducer}});
