# News Delivery App

## Project Overview

A mobile app that fetches news, using React Native, TypeScript, and Redux. Build using expo the project mirrors a real‑world delivery pipeline from requirements gathering to App Store‑ready binaries.  

The app presents the latest headlines in an infinite scrollable list. Users can pull to refresh and fetch latest news. To view details of the news the headline card can be tapped which leads to detailed article screen with image, source, author, published date and body text.


---

## Architecture

The app follows redux + react navigation architecture

```
    App --> ReduxStore
    ReduxStore --> FeedScreen
    FeedScreen --> ArticleScreen
    ReduxStore --> NewsSlice
    NewsSlice --> FetchTopHeadlinesThunk
    FeedScreen --> Flatlist
    FlaList --> ArticleCard
    ArticleCard --> ArticleScreen
    ArticleScreen --> ArticleDetails
```

---

## Setup and Run instructions

### Prerequisites
- Node.js
- Expo CLI
- NewsAPI Key
- npm
- Emulator or device with Expo go app

### Installation
```
    # Clone repository
    git clone https://github.com/sazzzzan10/news-delivery.git
    cd news-delivery

    #Install dependencies
    npm install

    # Create .env file and add the acauired newsAPI key as environment variable
    EXPO_PUBLIC_API_KEY=newsapi_key

    # Running the app
    npm start

```
---

## Running on Device
Scan the expo QR using Expo Go app

---

## Screnshots of key screens
<div style="display: flex; gap: 10px;">

  <img src="assets/screenshots/feed.jpeg" alt="Feed Screen" width="300" />
  <img src="assets/screenshots/news1.jpeg" alt="Artical Detail- News 1" width="300" />
   <img src="assets/screenshots/news2.jpeg" alt="Artical Detail- News 2" width="300" />

</div>