import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice ({
    name: "notification",
    initialState: {
        notification: [],
        count: 0,
    },
    reducers: {
        addNotification: (state, action) => {
            state.notification.push(action.payload);
        },
        setNotificationCount: (state, action) => {
            state.count = action.payload;
        },
        incrementNotification: (state) => {
            state.count += 1;
        },
        clearNotification: (state) => {
            state.count = 0;
            state.notification = [];
        },
        // removeNotification: (state, action) => {
        //     const idToRemove = action.payload;
        //     console.log(action.payload, 'id');
            
        //     console.log(typeof(idToRemove), 'id type');
            
        //     state.notification = state.notification.filter(n => n.id !== idToRemove);
        //     state.count = state.notification.length;
        // }

        removeNotification: (state, action) => {
            const index = action.payload;
            if (index >= 0 && index < state.notification.length){
                state.notification.splice(index, 1);
            }
        }
    }
})

export const { addNotification, setNotificationCount, incrementNotification, clearNotification, removeNotification} = notificationSlice.actions;
export default notificationSlice.reducer