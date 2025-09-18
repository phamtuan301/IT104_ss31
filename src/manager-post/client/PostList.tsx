import { Post } from "./post";
import PostRow from "./PostItem";

type Props = {
  posts: Post[];
  onDelete: (id: number) => void;
  onBlock: (id: number) => void;
  onEdit: (id: number) => void;
};

export default function PostList({ posts, onDelete, onBlock, onEdit }: Props) {
  return (
    <table className="w-full border-collapse border">
      <thead className="bg-gray-100">
        <tr>
          <th className="border px-3 py-2">STT</th>
          <th className="border px-3 py-2">Tiêu đề</th>
          <th className="border px-3 py-2">Hình ảnh</th>
          <th className="border px-3 py-2">Ngày viết</th>
          <th className="border px-3 py-2">Trạng thái</th>
          <th className="border px-3 py-2">Chức năng</th>
        </tr>
      </thead>
      <tbody>
        {posts.map((post, index) => (
          <PostRow
            key={post.id}
            post={post}
            index={index + 1}
            onDelete={onDelete}
            onBlock={onBlock}
            onEdit={onEdit}
          />
        ))}
      </tbody>
    </table>
    
  );
}
