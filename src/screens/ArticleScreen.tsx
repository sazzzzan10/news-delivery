import { RouteProp } from "@react-navigation/native";
import { View , Text, Image, StyleSheet} from "react-native";
import { RootStackParamList } from "../types/navigation";

type ArticleScreenRouteProp = RouteProp<RootStackParamList, 'Article'>;

type Props = {
  route: ArticleScreenRouteProp;
};
const ArticleScreen= ({route}:Props) => {
      const { article } = route.params;
  return (
        <View style={styles.card}>
            <Image source={   article.urlToImage
      ? { uri: article.urlToImage }
      : require('../../assets/icon.png')} style={styles.thumbnail} />
            <Text style={styles.title}>{article.title}</Text>
            <Text style={styles.source}>{article.publishedAt}</Text>
            <View style={{flexDirection:'row'}}>
            <Text style={styles.source}>{article.source.name},</Text>

            <Text style={styles.source}>{article.author}</Text>
            </View>
            <Text style={styles.content}>{article.content }</Text>

      </View>
  );
};

const styles=StyleSheet.create({
      card: {
    borderRadius: 8,
    padding: 12,
    marginVertical: 16,
    marginHorizontal: 16,

  },
  thumbnail: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginVertical: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  source: {
    fontSize: 12,
    color: '#666',
    paddingRight:8,
    marginTop:0
  },
  touchable: {
    minHeight: 44, // ensures 8-pt or more touch target
    justifyContent: 'center',
  },
  content:{
    marginTop: 8,
    fontSize:14
  }
})

export default ArticleScreen;
