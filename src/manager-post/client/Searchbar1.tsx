type Props = {
  search: string;
  setSearch: (val: string) => void;
  filter: string;
  setFilter: (val: string) => void;
};
export default function SearchBar({ search, setSearch, filter, setFilter }: Props) {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        placeholder="Nhập từ khóa tìm kiếm"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-3 py-2 rounded w-64"
      />
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="border px-3 py-2 rounded"
      >
        <option value="">Lọc bài viết</option>
        <option value="published">Đã xuất bản</option>
        <option value="draft">Bản nháp</option>
      </select>
    </div>
  );
}
