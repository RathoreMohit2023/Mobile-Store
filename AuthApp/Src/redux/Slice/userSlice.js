import {createSlice} from '@reduxjs/toolkit';   


const userSlice = createSlice ({
    name: "user",
    initialState: {
        user: null,
        login : false
    },
    reducers: {
        setUser: ( state, action) => {
            state.user = action.payload;
            state.login = true
        },
        logout: (state) => {
            state.user = null;
            state.login = false
        }
    }
})

export const { setUser, logout } = userSlice.actions;
export default userSlice.reducer;