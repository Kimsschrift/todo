export interface Todo {
  id: string;
  text: string;
  done: boolean;
}

export interface SearchResult {
  id: string;
  content: string;
  score: number;
}
