## Accessibility Findings – FeedScreen (React Native / Expo)
1. Performance
    - The performance seems to have increased after using React.memo as it stopped unnecessary re-rendering and expo-image also seems to be loading faster
2. ArticleCard Touchable:
   - Without accessibilityLabel talkback was reading the title of the news and after using the accessibilityLabel it read the content of accessibilityLabel

2. Images:
   - accessibilityLabel is used to describe image in article screen  

3. Text:
   - Titles truncated with ellipsis for long text 
   - Color contrast between title and background sufficient 

