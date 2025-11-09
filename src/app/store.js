import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/user/userSlice";
import studentReducer from "../features/student/studentSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    student: studentReducer,
  },
});
