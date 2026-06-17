import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../../types';

const productSlice = createSlice({
  name: 'products',
  initialState: { items: [] as Product[] },
  reducers: { setProducts(state, action: PayloadAction<Product[]>) { state.items = action.payload; } }
});

export const { setProducts } = productSlice.actions;
export default productSlice.reducer;
