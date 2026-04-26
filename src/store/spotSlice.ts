import { createSlice} from "@reduxjs/toolkit";

const spotSlice =createSlice({
  name: "spot",
  initialState: { bucketList: []}, //Gidilecek mekan listesi 
  reducers: {},
})

export default spotSlice.reducer;