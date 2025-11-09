import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Simulated async auth (replace with API later)
export const loginUserAsync = createAsyncThunk(
  "user/loginUserAsync",
  async ({ email, password }, { rejectWithValue }) => {
    await new Promise((r) => setTimeout(r, 600));
    if (email === "admin@school.com" && password === "admin123") {
      return {
        name: "Administrator",
        email,
        role: "admin",
      };
    }
    return rejectWithValue("Invalid credentials");
  }
);

const initialState = {
  user: null,
  isAuthenticated: false,
  status: "idle",
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logoutUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUserAsync.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUserAsync.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginUserAsync.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Login failed";
        state.isAuthenticated = false;
      });
  },
});

export const { logoutUser } = userSlice.actions;
export default userSlice.reducer;
