import { View , Text, TouchableOpacity} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { useEffect } from "react";
import { fetchTopHeadlines } from "../store/newsSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
type Props = NativeStackScreenProps<RootStackParamList, "Feed">;

const FeedScreen: React.FC<Props> = ({ navigation }) => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(fetchTopHeadlines("us"));
    }, [dispatch]);
  return (
        <View>
            <Text>
               { `                 ` } This is Feed Screen

         
            </Text>
                   <TouchableOpacity onPress={()=>{navigation.navigate("Article")}}>
                    <Text>{ `                 ` } Tap to Article Page</Text>
                </TouchableOpacity>
        </View>
  );
};

export default FeedScreen;