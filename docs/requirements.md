# News Delivery App Requirements

A mobile app that fetches personalized news, using React Native, TypeScript, and Redux. The project mirrors a real‑world delivery pipeline from requirements gathering to App Store‑ready binaries.

---

##  Target Audiences

A news app is targeted for general smartphones users above 16 who regularly read digital news. This includes students, working professionals and casual readers who like to read local, national and international news. The app will target people belonging to different gender, country with different interests so the homescreen needs to display just the headlines and needs to be fast and legible.  

---

## Core Features

- The homescreen will contain a card displaying just the headlines of latest news with a thumbnail for attraction and clarity. The headlines will be displayed in a scrollable list. Each item will include a headline, source, thumbnail and publication time.
- On tapping on the card, it will navigate to the Artical Detail Screenl which shows the full article including a larger image, title, author, publication date and body text.
The feed shall support a pull-to-refresh functionality to allow users to manually fetch lates news.
- It shall show proper messages when facing issues like network errors, no news available.  

---

## Non-functional Needs
- The app should load the headlines fast, so list virtualization is essential, thereby flatlist is to be used, if possible even memoization
- It should be readable, so WCAG AA specifications shall be followed with proper font scaling, contrast, screen-reader compatibility
- For offline mode it will display offline message but displaying last successfully fetched articles after caching will be preferred