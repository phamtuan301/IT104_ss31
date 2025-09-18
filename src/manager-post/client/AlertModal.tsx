interface AlertModalProps {
  open: boolean;
  message: string;
  onClose: () => void;
}

export default function AlertModal({ open, message, onClose }: AlertModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40">
      <div className="bg-white rounded-md shadow-lg w-[400px]">
        <div className="flex justify-between items-center border-b px-4 py-2">
          <h2 className="text-lg font-semibold">Cảnh báo</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>

        <div className="px-4 py-6 flex items-center gap-2 text-gray-700">
          <span className="text-yellow-500 text-xl">⚠</span>
          <p>{message}</p>
        </div>

        <div className="flex justify-end px-4 py-3 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded border border-gray-300 text-gray-600 hover:bg-gray-100"
          >
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
}
