import { Article } from "./article";

export type RootStackParamList = {
  Feed: undefined;
  Article: { article: Article};
};
