import { createSlice } from "@reduxjs/toolkit";
import { SLICES } from "../../utils/constants.js";

const initialState = {
    burgerIsOpen: false
}

export const commonSlice = createSlice({
    name: SLICES.COMMON_SLICE,
    initialState,
    reducers: {
        setBurger: (state) => {
            state.burgerIsOpen = !state.burgerIsOpen;
        }
    }
})

export default commonSlice.reducer;