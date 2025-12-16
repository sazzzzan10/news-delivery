import { configureStore } from '@reduxjs/toolkit'
import newsReducer from './newsSlice'
import devToolsEnhancer from "redux-devtools-expo-dev-plugin";

export const store = configureStore({
  reducer: {
    news: newsReducer,
  },
  devTools:true
// devTools: false,
//   enhancers: (getDefaultEnhancers) =>
//     getDefaultEnhancers().concat(devToolsEnhancer()),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;