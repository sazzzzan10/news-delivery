import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { RootStackParamList } from '../types/navigation';
import FeedScreen from '../screens/FeedScreen';
import ArticleScreen from '../screens/ArticleScreen';
import { TouchableOpacity } from 'react-native';



const Stack = createNativeStackNavigator<RootStackParamList>();
const RootNavigator = () =>{

    return (
            <Stack.Navigator 
               initialRouteName="Feed"
            >
                <Stack.Screen 
                    name="Feed"
                    component={FeedScreen}
                    options={{title:"Latest News"}}
                />

                <Stack.Screen 
                    name="Article"
                    component={ArticleScreen}
                    options={{title:"News Article"}}
                />
            </Stack.Navigator>
    )
}

export default RootNavigator;