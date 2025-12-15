import { NativeStackNavigationProp, NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "./navigation";

export type ArticleStackNavigationProp = NativeStackNavigationProp<RootStackParamList,'Article' >;
export type FeedStackNavigationProp = NativeStackScreenProps<RootStackParamList, "Feed">;
