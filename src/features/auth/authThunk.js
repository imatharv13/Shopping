import { createAsyncThunk } from "@reduxjs/toolkit";
import { createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    signInWithPopup,
    GoogleAuthProvider} from "firebase/auth";
import { auth } from "../../services/firebase";

export const registerUser = createAsyncThunk(
    "auth/registerUser",  // The first argument is the action type string that will be used to identify this thunk action
    async({name,email,password},thunkApi) => { // The second argument is an async function that performs the actual asynchronous operation (registering a user in this case)
        try { const userCredintials = await createUserWithEmailAndPassword(auth,name,email,password); // Use Firebase Authentication to create a new user with the provided email and password
            return userCredintials.user; // Return the user object from the user credentials if registration is successful
        } catch (error) {
            return thunkApi.rejectWithValue(error.message); // If there is an error during registration, reject the thunk with the error message
        }
    })

    // Login User Thunk

    export const loginUser = createAsyncThunk(
        "auth/loginUser", // Action type string for logging in a user
        async({email,password}, thunkApi) =>{
            try { const userCredintials = await signInWithEmailAndPassword(auth,email,password);
                return userCredintials.user; 
            } catch(error){
                return thunkApi.rejectWithValue(error.message);
            }
        })

    // Google Login     

    export const googleLogin = createAsyncThunk(
        "auth/googleLogin" , // 
        async(_, thunkApi) =>{
            try {
                const provider = new GoogleAuthProvider();
                const result = await signInWithPopup(auth,provider);
                return result.user
            } catch (error) {
                return thunkApi.rejectWithValue(error.message)
            }
        }
    )

    // Logout user 

    export const logoutUser = createAsyncThunk(
        'auth/logoutUser', 
       async (_,thunkApi) =>{
        try {
            await signOut(auth)
            return null;
        } catch (error) {
           return thunkApi.rejectWithValue(error.message) 
        }
       } 
    )

