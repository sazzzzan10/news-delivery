import { View , Text, TouchableOpacity, FlatList, ActivityIndicator, StyleSheet, RefreshControl} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { Profiler, useEffect, useState } from "react";
import { fetchTopHeadlines } from "../store/newsSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { FeedStackNavigationProp } from "../types/nav";
import { ArticleCard } from "../components/ArticleCard";
import {Article} from '../types/article';


const FeedScreen: React.FC<FeedStackNavigationProp> = ({ navigation }) => {
    const dispatch = useAppDispatch();
    const {articles, status}= useAppSelector(state=>state.news);
    const [page, setPage] =useState(1);
    const [refreshing, setRefreshing] = useState(false);
    useEffect(() => {
        dispatch(fetchTopHeadlines({country:"us",page:1}));
    }, [dispatch]);

    const onRefresh = async ()=>{
        setRefreshing(true);
        setPage(1);
        await dispatch(fetchTopHeadlines({country:'us',page:1}));
        setRefreshing(false);

    }
    const loadMore = async () =>{
        if (status === 'loading') return;
        const nextPage = page +1;
        const resultAction = await dispatch(fetchTopHeadlines({country:"us",page:nextPage}))
        if (fetchTopHeadlines.fulfilled.match(resultAction)) {
      setPage(nextPage);
        }
    }
    const retryFetch = () => {
        dispatch(fetchTopHeadlines({ country:"us",page:page }));
    };


  return (
        <View>
                    <Profiler id="newsProfiler" 
                      onRender={(id,phase,actualDuration)=>{
                        console.log({id, phase, actualDuration})
                      }}>
        {status === 'failed' && (
            <View style={styles.errorBanner}>
            <Text style={styles.errorText}>Failed to load articles.</Text>
            <TouchableOpacity style={styles.retryButton} onPress={retryFetch}>
                <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
            </View>
      )}
            <FlatList
                data={articles}
                keyExtractor={item => item.url || Math.random().toString()}
                renderItem={({item})=> <ArticleCard article={item}/>}
                showsVerticalScrollIndicator={false} 
                refreshControl={<RefreshControl refreshing={status==='loading'} onRefresh={onRefresh} />}
                onEndReached={loadMore}
                onEndReachedThreshold={0.5}
                />
            </Profiler>
        </View>
  );
};

const styles= StyleSheet.create({
     loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
    errorBanner: {
    backgroundColor: '#ffcccc',
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  errorText: { color: '#a00', fontWeight: 'bold' },
  retryButton: {
    backgroundColor: '#a00',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
  },
  retryText: { color: '#fff', fontWeight: 'bold' },
})
    

export default FeedScreen;