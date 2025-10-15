import React, { useState } from "react";
import "../css/CourseManager.css";
import { useNavigate } from "react-router-dom";

interface Course {
  id: number;
  name: string;
  status: "Đang hoạt động" | "Ngừng hoạt động";
}

const CourseManager: React.FC = () => {
    const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([
    { id: 1, name: "Lập trình C", status: "Đang hoạt động" },
    { id: 2, name: "Lập trình Frontend với ReactJS", status: "Ngừng hoạt động" },
    { id: 3, name: "Phân tích và thiết kế hệ thống", status: "Đang hoạt động" },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tất cả");
  const [currentPage, setCurrentPage] = useState(1);

  // Modal Thêm
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCourseName, setNewCourseName] = useState("");
  const [newStatus, setNewStatus] = useState<"Đang hoạt động" | "Ngừng hoạt động">(
    "Đang hoạt động"
  );
  const [error, setError] = useState("");

  // Modal Cập nhật
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editCourse, setEditCourse] = useState<Course | null>(null);

  const itemsPerPage = 5;

  // Lọc + tìm kiếm
  const filteredCourses = courses.filter((course) => {
    const matchStatus = filter === "Tất cả" || course.status === filter;
    const matchName = course.name.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchName;
  });

  // Phân trang
  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);
  const displayedCourses = filteredCourses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ====== THÊM MỚI ======
  const handleAddCourse = () => {
    const trimmedName = newCourseName.trim();

    if (trimmedName === "") {
      setError("Tên môn học không được để trống");
      return;
    }

    const isDuplicate = courses.some(
      (c) => c.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (isDuplicate) {
      setError("Tên môn học đã tồn tại");
      return;
    }

    const newItem: Course = {
      id: Date.now(),
      name: trimmedName,
      status: newStatus,
    };

    setCourses([newItem, ...courses]);
    setIsAddModalOpen(false);
    setNewCourseName("");
    setError("");
  };

  // ====== CẬP NHẬT ======
  const handleEditClick = (course: Course) => {
    setEditCourse(course);
    setIsEditModalOpen(true);
  };

  const handleUpdateCourse = () => {
    if (!editCourse) return;
    if (editCourse.name.trim() === "") {
      alert("Tên môn học không được để trống");
      return;
    }
    setCourses(
      courses.map((c) => (c.id === editCourse.id ? editCourse : c))
    );
    setIsEditModalOpen(false);
  };

  // Xóa
  const handleDelete = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xóa môn học này không?")) {
      setCourses(courses.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="course-container">
      <aside className="sidebar">
        <h2>📚 Study Tracker</h2>
        <ul>
          <li>📊 Thống kê</li>
          <li className="active">📘 Quản lý môn học</li>
          <li
            onClick={() => navigate("/lession")} // 👈 dòng chuyển trang khác
            style={{ cursor: "pointer" }}
          >
            
            📚 Quản lý bài học
            
            </li>
        </ul>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="header-top">
            <h1>Môn học</h1>
            <div className="header-actions">
              <select
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="Tất cả">Lọc theo trạng thái</option>
                <option value="Đang hoạt động">Đang hoạt động</option>
                <option value="Ngừng hoạt động">Ngừng hoạt động</option>
              </select>
              <button onClick={() => setIsAddModalOpen(true)}>
                + Thêm mới môn học
              </button>
            </div>
          </div>

          <div className="header-search">
            <input
              type="text"
              placeholder="Tìm kiếm môn học theo tên..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        <table>
          <thead>
            <tr>
              <th>Tên môn học</th>
              <th>Trạng thái</th>
              <th>Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {displayedCourses.map((course) => (
              <tr key={course.id}>
                <td>{course.name}</td>
                <td>
                  <span
                    className={`status ${
                      course.status === "Đang hoạt động" ? "active" : "inactive"
                    }`}
                  >
                    {course.status}
                  </span>
                </td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEditClick(course)}
                  >
                    ✏️
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(course.id)}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={currentPage === i + 1 ? "active" : ""}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </main>

      {/* ==== MODAL THÊM MỚI ==== */}
      {isAddModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Thêm mới môn học</h3>
              <button className="close-btn" onClick={() => setIsAddModalOpen(false)}>
                ✕
              </button>
            </div>

            <div className="modal-body">
              <label>Tên môn học</label>
              <input
                type="text"
                placeholder="Nhập tên môn học..."
                value={newCourseName}
                onChange={(e) => {
                  setNewCourseName(e.target.value);
                  setError("");
                }}
                className={error ? "error" : ""}
              />
              {error && <p className="error-text">{error}</p>}

              <label>Trạng thái</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    checked={newStatus === "Đang hoạt động"}
                    onChange={() => setNewStatus("Đang hoạt động")}
                  />
                  Đang hoạt động
                </label>
                <label>
                  <input
                    type="radio"
                    checked={newStatus === "Ngừng hoạt động"}
                    onChange={() => setNewStatus("Ngừng hoạt động")}
                  />
                  Ngừng hoạt động
                </label>
              </div>
            </div>

            <div className="modal-actions">
              <button className="cancel" onClick={() => setIsAddModalOpen(false)}>
                Hủy
              </button>
              <button className="add-btn" onClick={handleAddCourse}>
                Thêm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==== MODAL CẬP NHẬT ==== */}
      {isEditModalOpen && editCourse && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Cập nhật môn học</h3>
              <button
                className="close-btn"
                onClick={() => setIsEditModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <label>Tên môn học</label>
              <input
                type="text"
                value={editCourse.name}
                onChange={(e) =>
                  setEditCourse({ ...editCourse, name: e.target.value })
                }
              />

              <label>Trạng thái</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    checked={editCourse.status === "Đang hoạt động"}
                    onChange={() =>
                      setEditCourse({ ...editCourse, status: "Đang hoạt động" })
                    }
                  />
                  Đang hoạt động
                </label>
                <label>
                  <input
                    type="radio"
                    checked={editCourse.status === "Ngừng hoạt động"}
                    onChange={() =>
                      setEditCourse({ ...editCourse, status: "Ngừng hoạt động" })
                    }
                  />
                  Ngừng hoạt động
                </label>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="cancel"
                onClick={() => setIsEditModalOpen(false)}
              >
                Hủy
              </button>
              <button className="add-btn" onClick={handleUpdateCourse}>
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseManager;
