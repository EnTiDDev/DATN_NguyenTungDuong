import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { NotificationItem } from '../../types';

const notificationSlice = createSlice({
  name: 'notifications',
  initialState: { items: [] as NotificationItem[] },
  reducers: { setNotifications(state, action: PayloadAction<NotificationItem[]>) { state.items = action.payload; } }
});

export const { setNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;
