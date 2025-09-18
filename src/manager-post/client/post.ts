export type Post = {
  id: number;
  title: string;
  image: string;
  date: string;
  status: "active" | "inactive";
};