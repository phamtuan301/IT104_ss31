import { useState, useEffect } from "react";
import axios from "axios";

interface Post {
  id: number;
  title: string;
  image: string;
  content: string;
  status: boolean; // true = xuất bản, false = ngừng
}

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void; // callback reload lại list
  mode: "create" | "edit";
  editData?: Post;
}

export default function PostFormModal({ open, onClose, onSuccess, mode, editData }: Props) {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  // Khi mở modal ở chế độ edit -> fill sẵn dữ liệu
  useEffect(() => {
    if (mode === "edit" && editData) {
      setTitle(editData.title);
      setImage(editData.image);
      setContent(editData.content);
    } else {
      setTitle("");
      setImage("");
      setContent("");
    }
    setError("");
  }, [mode, editData, open]);

  // Validate dữ liệu
  const validate = async () => {
    if (!title.trim() || !image.trim() || !content.trim()) {
      return "Tên bài viết, hình ảnh và nội dung không được để trống!";
    }

    // Kiểm tra trùng tên bài viết (trừ bài đang edit)
    const res = await axios.get<Post[]>("http://localhost:8080/posts");
    const duplicate = res.data.find(
      (p) => p.title.toLowerCase() === title.toLowerCase() && p.id !== editData?.id
    );
    if (duplicate) {
      return "Tên bài viết đã tồn tại!";
    }
    return "";
  };

  // Submit
  const handleSubmit = async () => {
    const err = await validate();
    if (err) {
      setError(err);
      return;
    }

    try {
      if (mode === "create") {
        await axios.post("http://localhost:8080/posts", {
          title,
          image,
          content,
          status: true,
        });
      } else if (mode === "edit" && editData) {
        await axios.put(`http://localhost:8080/posts/${editData.id}`, {
          ...editData,
          title,
          image,
          content,
        });
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("Lỗi khi lưu bài viết:", error);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white rounded-lg shadow-lg w-[500px] p-6">
        <h2 className="text-xl font-bold mb-4">
          {mode === "create" ? "Thêm mới bài viết" : "Cập nhật bài viết"}
        </h2>

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <div className="mb-3">
          <label className="block text-sm font-medium">Tên bài viết</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 w-full rounded"
          />
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium">Hình ảnh</label>
          <input
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="border p-2 w-full rounded"
          />
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium">Nội dung</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="border p-2 w-full rounded"
          />
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Hủy
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {mode === "create" ? "Thêm mới" : "Cập nhật"}
          </button>
        </div>
      </div>
    </div>
  );
}
