export type BookCard = {
  workId: string;          
  title: string;
  authors: string[];
  coverUrl?: string;
};

export type BookDetail = BookCard & {
  description?: string;
  firstPublishDate?: string;
};
