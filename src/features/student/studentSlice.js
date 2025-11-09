import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [
    { id: "S001", name: "Aarav Sharma", grade: "10", section: "A", status: "Active" },
    { id: "S002", name: "Diya Patel", grade: "9", section: "B", status: "Active" },
    { id: "S003", name: "Rohan Gupta", grade: "10", section: "C", status: "Inactive" },
  ],
  filters: { query: "", grade: "All", status: "All" },
};

const studentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {
    setQuery: (state, action) => {
      state.filters.query = action.payload;
    },
    setGradeFilter: (state, action) => {
      state.filters.grade = action.payload;
    },
    setStatusFilter: (state, action) => {
      state.filters.status = action.payload;
    },
    addStudent: (state, action) => {
      state.list.push(action.payload);
    },
    removeStudent: (state, action) => {
      state.list = state.list.filter((s) => s.id !== action.payload);
    },
  },
});

export const { setQuery, setGradeFilter, setStatusFilter, addStudent, removeStudent } =
  studentSlice.actions;

export default studentSlice.reducer;
