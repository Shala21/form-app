// Importiamo createSlice da Redux Toolkit
import { createSlice } from "@reduxjs/toolkit";

const infoSlice = createSlice({
    name: "info",
    initialState: {
        firstName: "",
        lastName: "",
        email: "",
        phone: ""
    },
    reducers: {
        //setInfo: (state, action) => {
        setInfo: (state, { payload }) => {
            return { ...state, ...payload };
        },
        clearInfo: () => {
            return {
                firstName: "",
                lastName: "",
                email: "",
                phone: ""
            }
        }
    }
});

// Esportiamo le azioni da usare nei componenti
export const { setInfo, clearInfo } = infoSlice.actions;

// Esportiamo il reducer per usarlo nello store
export default infoSlice.reducer;