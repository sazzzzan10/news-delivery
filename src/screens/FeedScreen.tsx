import { View , Text, TouchableOpacity} from "react-native";

const FeedScreen: React.FC<any>= (props) => {

  return (
        <View>
            <Text>
               { `                 ` } This is Feed Screen

         
            </Text>
                   <TouchableOpacity onPress={()=>{props.navigation.navigate("Article")}}>
                    <Text>{ `                 ` } Tap to Article Page</Text>
                </TouchableOpacity>
        </View>
  );
};

export default FeedScreen;