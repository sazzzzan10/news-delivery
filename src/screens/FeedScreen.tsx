import { View , Text, TouchableOpacity, FlatList, ActivityIndicator, StyleSheet} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { useEffect } from "react";
import { fetchTopHeadlines } from "../store/newsSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { FeedStackNavigationProp } from "../types/nav";
import { ArticleCard } from "../components/ArticleCard";
import {Article} from '../types/article';


const FeedScreen: React.FC<FeedStackNavigationProp> = ({ navigation }) => {
    const dispatch = useAppDispatch();
    const {articles, status}= useAppSelector(state=>state.news);
    useEffect(() => {
        dispatch(fetchTopHeadlines("us"));
    }, [dispatch]);
      if (status === 'loading') {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#6200ee" />
      </View>
    );
  }

  if (status === 'failed') {
    return (
      <View style={styles.loaderContainer}>
        <Text>Failed to load articles. Please try again.</Text>
      </View>
    );
  }

  return (
        <View>

            <FlatList
                data={articles}
                keyExtractor={item => item.url || Math.random().toString()}
                renderItem={({item})=> <ArticleCard article={item}/>}
                showsVerticalScrollIndicator={false} 
                />

        </View>
  );
};

const styles= StyleSheet.create({
     loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
    

export default FeedScreen;