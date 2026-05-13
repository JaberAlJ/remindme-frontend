import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = `${process.env.REACT_APP_BACKEND_API_URL}/reminders/`;

const initialState = {
  reminders: [],
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};

export const createReminder = createAsyncThunk("reminders/create", async (data, thunkAPI) => {
  try {
    const token = thunkAPI.getState().auth.user.token;
    return (await axios.post(API_URL, data, { headers: { Authorization: `Bearer ${token}` } })).data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const getReminders = createAsyncThunk("reminders/getAll", async (_, thunkAPI) => {
  try {
    const token = thunkAPI.getState().auth.user.token;
    return (await axios.get(API_URL, { headers: { Authorization: `Bearer ${token}` } })).data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const updateReminder = createAsyncThunk("reminders/update", async ({ id, data }, thunkAPI) => {
  try {
    const token = thunkAPI.getState().auth.user.token;
    return (await axios.put(API_URL + id, data, { headers: { Authorization: `Bearer ${token}` } })).data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const deleteReminder = createAsyncThunk("reminders/delete", async (id, thunkAPI) => {
  try {
    const token = thunkAPI.getState().auth.user.token;
    await axios.delete(API_URL + id, { headers: { Authorization: `Bearer ${token}` } });
    return id;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const reminderSlice = createSlice({
  name: "reminder",
  initialState,
  reducers: { reset: () => initialState },
  extraReducers: (builder) => {
    builder
      .addCase(getReminders.fulfilled, (state, action) => { state.reminders = action.payload; })
      .addCase(createReminder.fulfilled, (state, action) => { state.reminders.push(action.payload); })
      .addCase(updateReminder.fulfilled, (state, action) => {
        state.reminders = state.reminders.map(r => r._id === action.payload._id ? action.payload : r);
      })
      .addCase(deleteReminder.fulfilled, (state, action) => {
        state.reminders = state.reminders.filter(r => r._id !== action.payload);
      });
  },
});

export const { reset } = reminderSlice.actions;
export default reminderSlice.reducer;
