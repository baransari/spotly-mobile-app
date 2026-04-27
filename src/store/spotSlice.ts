import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Spot {
  id: string,
  title : string,
  description: string,
}

interface SpotState {
  bucketList: Spot[],
  
}

const initialState : SpotState ={
  bucketList : [
    { id: '1', title: 'Galata Kulesi', description: 'Gün batımında kesinlikle gidilecek.' }
  ],
  }

// REDUCERS 
const spotSlice = createSlice({
  name: 'spots',
  initialState,
  reducers: {
    //Listeye mekan ekleme
    addBucketList : (state,action: PayloadAction<Spot>) =>{
      //Eğer zaten ekliyse birdaha ekleme
      const exists = state.bucketList.find(spot => spot.id === action.payload.id);
      if(!exists) {
        state.bucketList.push(action.payload);""
      }
    },

    //Listeden mekan çıkarma
    removeFromBucketList : (state,action: PayloadAction<string>) =>{
      state.bucketList = state.bucketList.filter(spot => spot.id !== action.payload)
    }
  }
})

export const {addBucketList, removeFromBucketList} = spotSlice.actions;
export default spotSlice.reducer;