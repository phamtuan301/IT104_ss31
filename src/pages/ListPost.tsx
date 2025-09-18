import React, { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "../manager-post/client/Searchbar1";
import PostTable from "../manager-post/client/PostList";
import ConfirmModal from "../manager-post/client/ConfirmModal";
import AddPostModal from "../manager-post/client/AddPostModal";
import PostFormModal from "../manager-post/client/FormModal"; // ✅ modal sửa

import "../../src/App.css";

export type Post = {
  id: number;
  title: string;
  image: string;
  date: string;
  content: string;
  status: "active" | "inactive";
};

export default function ListPost() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  // ✅ modal confirm block
  const [openConfirm, setOpenConfirm] = useState(false);

  // ✅ modal thêm mới
  const [openAddForm, setOpenAddForm] = useState(false);

  // ✅ modal sửa
  const [openEditForm, setOpenEditForm] = useState(false);
  const [editData, setEditData] = useState<Post | undefined>(undefined);

  // ✅ lấy dữ liệu
 const fetchPosts = async () => {
  try {
    setLoading(true);
    const res = await axios.get("http://localhost:8080/posts");

    // Gán mặc định active nếu không có status
    const normalized = res.data.map((p: Post) => ({
      ...p,
      status: p.status || "active",
    }));

    setPosts(normalized);
  } catch (err) {
    setError("Không thể tải dữ liệu!");
  } finally {
    setLoading(false);
  }
};


  // ✅ mở modal xác nhận chặn
  const handleBlockClick = (id: number) => {
    const post = posts.find((p) => p.id === id);
    if (post) {
      setSelectedPost(post);
      setOpenConfirm(true);
    }
  };

  // ✅ xác nhận chặn / bỏ chặn
  const handleConfirmBlock = async () => {
    if (!selectedPost) return;
    const newStatus =
      selectedPost.status === "active" ? "inactive" : "active";

    await axios.patch(`http://localhost:8080/posts/${selectedPost.id}`, {
      status: newStatus,
    });

    setOpenConfirm(false);
    setSelectedPost(null);
    fetchPosts();
  };

  // ✅ xóa bài viết
  const handleDelete = async (id: number) => {
    await axios.delete(`http://localhost:8080/posts/${id}`);
    fetchPosts();
  };

  // ✅ mở form thêm mới
  const handleAdd = () => {
    setOpenAddForm(true);
  };

  // ✅ mở form sửa
  const handleEdit = (id: number) => {
    const post = posts.find((p) => p.id === id);
    if (post) {
      setEditData(post);
      setOpenEditForm(true);
    }
  };

  // ✅ lọc + search
  const filteredPosts = posts.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter ? p.status === filter : true;
    return matchSearch && matchFilter;
  });

  return (
    <div className="p-6">
      {/* Thanh tìm kiếm + nút thêm mới */}
      <div className="flex justify-between items-center mb-4">
        <SearchBar
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
        />
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Thêm mới bài viết
        </button>
      </div>

      {/* Nội dung */}
      {loading ? (
        <p>Đang tải...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : filteredPosts.length === 0 ? (
        <p className="text-gray-500 italic">Không có kết quả tìm kiếm</p>
      ) : (
        <PostTable
          posts={filteredPosts}
          onDelete={handleDelete}
          onBlock={handleBlockClick}
          onEdit={handleEdit} // ✅ gọi form sửa
        />
      )}

      {/* Modal xác nhận chặn */}
      <ConfirmModal
        open={openConfirm}
        title="Xác nhận"
        message="Bạn có chắc chắn muốn ngừng xuất bản bài viết?"
        onCancel={() => setOpenConfirm(false)}
        onConfirm={handleConfirmBlock}
      />

      {/* Modal thêm mới */}
      <AddPostModal
        open={openAddForm}
        onClose={() => setOpenAddForm(false)}
        onSuccess={fetchPosts}
        existingTitles={posts.map((p) => p.title)}
      />

      {/* Modal sửa */}
      <PostFormModal
        open={openEditForm}
        onClose={() => setOpenEditForm(false)}
        onSuccess={fetchPosts}
        mode="edit"
        editData={editData}
      />
    </div>
  );
}
