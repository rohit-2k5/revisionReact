import {createSlice, createAsyncThunk} from "@reduxjs/toolkit"
import axios from "axios"

// async thunk api calling for fetching users
export const fetchUser = createAsyncThunk("users/fetchUser", async() => {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users");
        // console.log(res);
        return res.data;
    }
)

// slice for the user
export const userSlice = createSlice({
    name: "users",
    initialState: {
        data: [],
        loading: false,
        error: null,
    },
    reducers : {}, 
    extraReducers : (builder) => {
        builder
        .addCase(fetchUser.pending, (state) => {
            state.loading = true;
        })
        .addCase(fetchUser.fulfilled, (state, action) =>{
            state.loading = false;
            state.data = action.payload;
        })
        .addCase(fetchUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        })
    }
})

export default userSlice.reducer;

