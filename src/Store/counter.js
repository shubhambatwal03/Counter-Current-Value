import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",
    initialState: { counterVal: 0, privacy: false },
    reducers: {
        increment: (state) => {
            state.counterVal++;
        },
        decrement: (state) => {
            state.counterVal--;
        },
        addition: (state, action) => {
            state.counterVal += action.payload.num;
        },
        subtraction: (state, action) => {
            state.counterVal -= action.payload.num;
        },
        privacyToggle: (state) => {
            state.privacy = !state.privacy;
        }
    }
});


export const counterActions = counterSlice.actions;
export default counterSlice;