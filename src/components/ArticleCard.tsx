import { useNavigation } from "@react-navigation/native";
import { TouchableOpacity, View, Image, Text, StyleSheet } from "react-native";
import { Article } from "../types/article";
import { ArticleStackNavigationProp } from "../types/nav";
import React from "react";

export const ArticleCard = React.memo(({ article }: { article: Article }) => {

const navigation = useNavigation<ArticleStackNavigationProp>();
  return (
    <TouchableOpacity onPress={() => navigation.navigate('Article', { article })}
      accessibilityLabel={`Open article: ${article.title}`}
  accessibilityHint="Navigates to the article details screen"
  accessibilityRole="button"
    >
      <View style={styles.card}>
        <Image source={   article.urlToImage
      ? { uri: article.urlToImage }
      : require('../../assets/icon.png')} style={styles.thumbnail} />
        <View style={styles.description}>
            <Text style={styles.title} numberOfLines={3} ellipsizeMode="tail">{article.title}</Text>
            <Text style={styles.source}>{article.source.name}</Text>
      </View>
      </View>
    </TouchableOpacity>
  );
});

const styles= StyleSheet.create({
    card:{
        backgroundColor: '#ccc',
        borderRadius:8,
        padding:12,
        marginVertical:8,
        marginHorizontal:16,
        flexDirection: 'row',
        height:100,
        
    },
    thumbnail:{
        flex:1,
        borderRadius:8,
        marginBottom:8

    },
    title:{
        fontSize: 16,
        fontWeight:'600',
        paddingHorizontal:16,
        alignSelf:"flex-start",
        // flexShrink:1

    },
    source:{
        fontSize:12,
        color:'#666',
        paddingHorizontal:16

    },
    description:{
        flex: 3,
        marginLeft: 8,
        justifyContent: 'center',
    }
})