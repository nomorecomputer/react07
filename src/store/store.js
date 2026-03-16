import { configureStore } from "@reduxjs/toolkit";
import messageReducr from "../slice/messageSlice";

export const store = configureStore({
  reducer: {
    message: messageReducr,
  },
});

export default store;
