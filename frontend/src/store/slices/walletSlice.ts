import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { WalletSummary } from '../../types';

const walletSlice = createSlice({
  name: 'wallet',
  initialState: { summary: null as WalletSummary | null },
  reducers: { setWalletSummary(state, action: PayloadAction<WalletSummary>) { state.summary = action.payload; } }
});

export const { setWalletSummary } = walletSlice.actions;
export default walletSlice.reducer;
