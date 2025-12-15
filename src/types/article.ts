export interface Article  {
    source: {
        id:string;
        name:string;
    }
    author: string | null;
    title: string;
    description: string | null;
    url: string | null;
    urlToImage: string | null;
    publishedAt: string;
    content: string
};
