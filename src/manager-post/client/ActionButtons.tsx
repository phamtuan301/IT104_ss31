type Props = {
  id: number;
  onDelete: (id: number) => void;
  onBlock: (id: number) => void;
  onEdit: (id: number) => void;
};

export default function ActionButtons({ id, onDelete, onBlock, onEdit }: Props) {
  return (
    <div className="flex gap-2 justify-center">
      <button
        onClick={() => onBlock(id)}
        className="bg-yellow-500 text-white px-2 py-1 rounded"
      >
        Chặn
      </button>
      <button
        onClick={() => onEdit(id)}
        className="bg-blue-500 text-white px-2 py-1 rounded"
      >
        Sửa
      </button>
      <button
        onClick={() => onDelete(id)}
        className="bg-red-500 text-white px-2 py-1 rounded"
      >
        Xóa
      </button>
    </div>
  );
}
