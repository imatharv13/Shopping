import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../features/auth/authSlice'; // Import the auth reducer from the auth slice

const store  = configureStore({
    reducer : {
        auth : authReducer, // Add the auth reducer to the store configuration
    }
});

export default store; // Export the configured store for use in the application
