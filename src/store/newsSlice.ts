import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { Article } from "../types/article";

const BASE_URL = "https://newsapi.org/v2/top-headlines";

export interface NewsState {
  articles: Article[];
  status: "idle" | "loading" | "failed";
}

export const fetchTopHeadlines = createAsyncThunk<Article[],string>(
  'news/fetchTopHeadlines',
  async (country = 'us') => {
    
    const response = await fetch(`${BASE_URL}?country=${country}&apiKey=${process.env.EXPO_PUBLIC_API_KEY}`);
    const data = await response.json();
    return data.articles as Article[];
  }
);
const initialState: NewsState = {
  articles: [],
  status: "idle",
};

export const newsSlice = createSlice({
  name: "news",
    initialState,
  reducers: {
    // keep empty or add synchronous reducers only
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTopHeadlines.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTopHeadlines.fulfilled, (state, action) => {
        state.status = "idle";
        state.articles = action.payload;
      })
      .addCase(fetchTopHeadlines.rejected, (state) => {
        state.status = "failed";
      });
  },
});
// Action creators are generated for each case reducer function
export default newsSlice.reducer