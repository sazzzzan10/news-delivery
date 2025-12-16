import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { Article } from "../types/article";

const BASE_URL = "https://newsapi.org/v2/top-headlines";

export interface NewsState {
  articles: Article[];
  status: "idle" | "loading" | "failed";
}

export const fetchTopHeadlines = createAsyncThunk<Article[], { country?: string; page?: number } >(
  'news/fetchTopHeadlines',
  async ({country = 'us',page=1}) => {
    const pageSize = 20;

    const response = await fetch(`${BASE_URL}?country=${country}&pageSize=${pageSize}&page=${page}&apiKey=${process.env.EXPO_PUBLIC_API_KEY}`);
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
        
        const page = action.meta.arg.page ?? 1;
        if(page==1){
            state.articles = action.payload;
        }
        else {
            state.articles=[...state.articles, ...action.payload];
        }
        
      })
      .addCase(fetchTopHeadlines.rejected, (state) => {
        state.status = "failed";
      });
  },
});
// Action creators are generated for each case reducer function
export default newsSlice.reducer