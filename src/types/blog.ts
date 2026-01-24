export interface Blog {
    id: number;
    title: string;
    category: string[];
    description: string;
    date: string;
    coverImage: string;
    content: string;
    author: {
        name: string;
        avatar: string;
        designation: string;
    };
    likes: number;
    comments: number;
}
