import { useState } from "react";
import ConfirmModal from "./ConfirmModal";
import AlertModal from "./AlertModal";
import axios from "axios";

interface AddPostModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void; // callback reload list
  existingTitles: string[]; // để check trùng tên
}

export default function AddPostModal({
  open,
  onClose,
  onSuccess,
  existingTitles,
}: AddPostModalProps) {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");

  const [openConfirmReset, setOpenConfirmReset] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  if (!open) return null;
  const resetForm = () => {
    setTitle("");
    setImage("");
    setContent("");
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      setAlertMessage("Tên bài viết không được phép để trống");
      return;
    }
    if (!image.trim()) {
      setAlertMessage("Hình ảnh không được phép để trống");
      return;
    }
    if (!content.trim()) {
      setAlertMessage("Nội dung không được phép để trống");
      return;
    }
    if (existingTitles.includes(title.trim())) {
      setAlertMessage("Tên bài viết đã tồn tại");
      return;
    }

    // Gọi API
    await axios.post("http://localhost:8080/posts", {
  title,
  image,
  date: new Date().toISOString(),
  content,
  status: "active", // ✅ luôn mặc định active khi thêm mới
});

    // Thành công
    resetForm();
    onClose();
    onSuccess(); // reload list
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40">
      <div className="bg-white rounded-md shadow-lg w-[600px] max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center border-b px-4 py-2">
          <h2 className="text-xl font-semibold">Thêm mới bài viết</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-4 space-y-4">
          <div>
            <label className="block mb-1 font-medium">Tên bài viết</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border px-3 py-2 rounded"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Hình ảnh</label>
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full border px-3 py-2 rounded"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Nội dung</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Nhập nội dung"
              className="w-full border px-3 py-2 rounded h-40"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 px-4 py-3 border-t">
          <button
            onClick={() => setOpenConfirmReset(true)}
            className="px-4 py-2 rounded border border-gray-300 text-gray-600 hover:bg-gray-100"
          >
            Làm mới
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
          >
            Xuất bản
          </button>
        </div>
      </div>

      {/* Modal xác nhận reset */}
      <ConfirmModal
        open={openConfirmReset}
        title="Xác nhận"
        message="Bạn có chắc chắn muốn xóa hết dữ liệu trong form?"
        onCancel={() => setOpenConfirmReset(false)}
        onConfirm={() => {
          resetForm();
          setOpenConfirmReset(false);
        }}
      />

      {/* Modal cảnh báo */}
      <AlertModal
        open={!!alertMessage}
        message={alertMessage}
        onClose={() => setAlertMessage("")}
      />
    </div>
  );
}
