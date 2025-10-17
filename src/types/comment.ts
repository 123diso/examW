export type Comment = {
  id: number;
  name: string;
  email: string;
  body: string;
};

export type SearchBarProps = {
  onSearch: (id: number) => void;
};