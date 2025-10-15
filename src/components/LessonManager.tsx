import React, { useState } from "react";
import "../css/CourseManager.css";
import { useNavigate } from "react-router-dom";

interface Course {
  id: number;
  name: string;
  duration: number; 
  status: "Đã hoàn thành" | "Chưa hoàn thành";
}

const CourseManager: React.FC = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([
    { id: 1, name: "Session 01 - Tổng quan về HTML", duration: 45, status: "Đã hoàn thành" },
    { id: 2, name: "Session 02 - The Inline và Block", duration: 60, status: "Chưa hoàn thành" },
    { id: 3, name: "Session 03 - Form và Table", duration: 40, status: "Chưa hoàn thành" },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tất cả");
  const [currentPage, setCurrentPage] = useState(1);

  // Modal Thêm
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCourseName, setNewCourseName] = useState("");
  const [newDuration, setNewDuration] = useState<number | "">("");
  const [newStatus, setNewStatus] = useState<"Đã hoàn thành" | "Chưa hoàn thành">(
    "Chưa hoàn thành"
  );
  const [error, setError] = useState("");

  // Modal Cập nhật
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editCourse, setEditCourse] = useState<Course | null>(null);
  const [editDuration, setEditDuration] = useState<number | "">("");

  const itemsPerPage = 3;

  // Lọc + tìm kiếm
  const filteredCourses = courses.filter((course) => {
    const matchStatus = filter === "Tất cả" || course.status === filter;
    const matchName = course.name.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchName;
  });

  // Phân trang
  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / itemsPerPage));
  const displayedCourses = filteredCourses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ====== THÊM MỚI ======
  const handleAddCourse = () => {
    const trimmedName = newCourseName.trim();
    if (trimmedName === "") {
      setError("Tên bài học không được để trống");
      return;
    }
    // check duplicate name (case-insensitive)
    const isDup = courses.some((c) => c.name.toLowerCase() === trimmedName.toLowerCase());
    if (isDup) {
      setError("Tên bài học đã tồn tại");
      return;
    }
    // duration validation
    const durationNum = typeof newDuration === "number" ? newDuration : Number(newDuration);
    if (!durationNum || durationNum <= 0) {
      setError("Thời gian học phải lớn hơn 0 (phút)");
      return;
    }

    const newItem: Course = {
      id: Date.now(),
      name: trimmedName,
      duration: durationNum,
      status: newStatus,
    };
    setCourses([newItem, ...courses]);
    setIsAddModalOpen(false);
    setNewCourseName("");
    setNewDuration("");
    setNewStatus("Chưa hoàn thành");
    setError("");
  };

  // ====== CẬP NHẬT ======
  const handleEditClick = (course: Course) => {
    setEditCourse(course);
    setEditDuration(course.duration);
    setIsEditModalOpen(true);
  };

  const handleUpdateCourse = () => {
    if (!editCourse) return;
    const trimmed = editCourse.name.trim();
    if (trimmed === "") {
      setError("Tên bài học không được để trống");
      return;
    }
    // check duplicate (exclude current edited id)
    const isDup = courses.some(
      (c) => c.id !== editCourse.id && c.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (isDup) {
      setError("Tên bài học đã tồn tại");
      return;
    }
    const durationNum = typeof editDuration === "number" ? editDuration : Number(editDuration);
    if (!durationNum || durationNum <= 0) {
      setError("Thời gian học phải lớn hơn 0 (phút)");
      return;
    }

    setCourses(courses.map((c) =>
      c.id === editCourse.id ? { ...editCourse, name: trimmed, duration: durationNum } : c
    ));
    setIsEditModalOpen(false);
    setEditCourse(null);
    setEditDuration("");
    setError("");
  };

  // Xóa
  const handleDelete = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xóa bài học này không?")) {
      setCourses(courses.filter((c) => c.id !== id));
    }
  };

  // Checkbox: đánh dấu hoàn thành (tại 1 hàng)
  const handleToggleComplete = (id: number, checked: boolean) => {
    setCourses(courses.map((c) => (c.id === id ? { ...c, status: checked ? "Đã hoàn thành" : "Chưa hoàn thành" } : c)));
  };

  return (
    <div className="course-container">
      <aside className="sidebar">
        <h2>📚 Study Tracker</h2>
        <ul>
          <li>📊 Thống kê</li>
          <li
            className="active"
            onClick={() => navigate("/courseManager")}
            style={{ cursor: "pointer" }}
          >
            📘 Quản lý môn học
          </li>
          <li
            onClick={() => navigate("/lessonManager")}
            style={{ cursor: "pointer" }}
          >
            📚 Quản lý bài học
          </li>
        </ul>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="header-top">
            <h1>Bài học</h1>
            <div className="header-actions">
              <select
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="Tất cả">Lọc theo trạng thái</option>
                <option value="Đã hoàn thành">Đã hoàn thành</option>
                <option value="Chưa hoàn thành">Chưa hoàn thành</option>
              </select>
              <button onClick={() => {
                setIsAddModalOpen(true);
                setError("");
                setNewCourseName("");
                setNewDuration("");
                setNewStatus("Chưa hoàn thành");
              }}>
                + Thêm mới Bài Học
              </button>
            </div>
          </div>

          <div className="header-search">
            <input
              type="text"
              placeholder="Tìm kiếm bài học theo tên..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        <table>
          <thead>
            <tr>
              <th></th>
              <th>Tên bài học</th>
              <th>Thời gian (phút)</th>
              <th>Trạng thái</th>
              <th>Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {displayedCourses.map((course) => (
              <tr key={course.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={course.status === "Đã hoàn thành"}
                    onChange={(e) => handleToggleComplete(course.id, e.target.checked)}
                  />
                </td>
                <td>{course.name}</td>
                <td>{course.duration}</td>
                <td>
                  <span
                    className={`status ${
                      course.status === "Chưa hoàn thành" ? "inactive" : "active"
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
            {displayedCourses.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", padding: "20px 0" }}>
                  Không có bài học phù hợp
                </td>
              </tr>
            )}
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
              <h3>Thêm mới bài học</h3>
              <button className="close-btn" onClick={() => setIsAddModalOpen(false)}>
                ✕
              </button>
            </div>

            <div className="modal-body">
              <label>Tên bài học</label>
              <input
                type="text"
                placeholder="Nhập tên bài học..."
                value={newCourseName}
                onChange={(e) => {
                  setNewCourseName(e.target.value);
                  setError("");
                }}
                className={error ? "error" : ""}
              />
              {error && <p className="error-text">{error}</p>}

              <label>Thời gian học (phút)</label>
              <input
                type="number"
                min={1}
                placeholder="vd: 45"
                value={newDuration === "" ? "" : newDuration}
                onChange={(e) => {
                  const v = e.target.value;
                  setNewDuration(v === "" ? "" : Number(v));
                  setError("");
                }}
              />

              <label>Trạng thái</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    checked={newStatus === "Chưa hoàn thành"}
                    onChange={() => setNewStatus("Chưa hoàn thành")}
                  />
                  Chưa hoàn thành
                </label>
                <label>
                  <input
                    type="radio"
                    checked={newStatus === "Đã hoàn thành"}
                    onChange={() => setNewStatus("Đã hoàn thành")}
                  />
                  Đã hoàn thành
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
              <h3>Cập nhật bài học</h3>
              <button
                className="close-btn"
                onClick={() => {
                  setIsEditModalOpen(false);
                  setEditCourse(null);
                  setError("");
                }}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <label>Tên bài học</label>
              <input
                type="text"
                value={editCourse.name}
                onChange={(e) =>
                  setEditCourse({ ...editCourse, name: e.target.value })
                }
                className={error ? "error" : ""}
              />
              {error && <p className="error-text">{error}</p>}

              <label>Thời gian học (phút)</label>
              <input
                type="number"
                min={1}
                value={editDuration === "" ? "" : editDuration}
                onChange={(e) => {
                  const v = e.target.value;
                  setEditDuration(v === "" ? "" : Number(v));
                  setError("");
                }}
              />

              <label>Trạng thái</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    checked={editCourse.status === "Chưa hoàn thành"}
                    onChange={() =>
                      setEditCourse({ ...editCourse, status: "Chưa hoàn thành" })
                    }
                  />
                  Chưa hoàn thành
                </label>
                <label>
                  <input
                    type="radio"
                    checked={editCourse.status === "Đã hoàn thành"}
                    onChange={() =>
                      setEditCourse({ ...editCourse, status: "Đã hoàn thành" })
                    }
                  />
                  Đã hoàn thành
                </label>
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="cancel"
                onClick={() => {
                  setIsEditModalOpen(false);
                  setEditCourse(null);
                }}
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
