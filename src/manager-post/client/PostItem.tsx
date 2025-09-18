import { Post } from "./post";
import ActionButtons from "./ActionButtons";
import ConfirmModal from "./ConfirmModal";
import ListPost from "../../pages/ListPost";
type Props = {
  post: Post;
  index: number;
  onDelete: (id: number) => void;
  onBlock: (id: number) => void;
  onEdit: (id: number) => void;
};

export default function PostItem({ post, index, onDelete, onBlock, onEdit }: Props) {
  return (
    <tr className="text-center">
      <td className="border px-3 py-2">{index}</td>
      <td className="border px-3 py-2 text-left">{post.title}</td>
      <td className="border px-3 py-2">
        <img
          src={post.image}
          alt={post.title}
          className="w-12 h-12 mx-auto rounded-full object-cover"
        />
      </td>
      <td className="border px-3 py-2">{post.date}</td>
      <td className="border px-3 py-2">
        {post.status === "active" ? (
                    <span className="text-green-600 font-medium">
                      Đã xuất bản
                    </span>
                  ) : (
                    <span className="text-red-600 font-medium">
                      Ngừng xuất bản
                    </span>
                  )}
      </td>
      <td className="border px-3 py-2">
        <ActionButtons
          id={post.id}
          onDelete={onDelete}
          onBlock={onBlock}
          onEdit={onEdit}
        >
         </ActionButtons>

      </td>
    </tr>
  );
}
