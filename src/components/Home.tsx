import styles from "../css/home.module.css";
import roundIcon from "../assets/round.png";
import search from "../assets/search.png"
import love from "../assets/heart.png"
import user from "../assets/man.png"
import { Link } from "react-router-dom";

export default function Home() {

    
    return (
        <div className={styles.home}>
            <header className={styles.header}>
                <div className={styles["header-1"]}>
                    <img
                       className={styles["search-icon"]}
                       src={search} 
                       alt="Search icon"
                    />
                    <input
                        type="search"
                        className={styles.search}
                        placeholder="      Tìm kiếm"
                    />
                </div>

                <span className={styles["header-page"]}>
                    <Link to="/home"> Trang chủ  </Link>
                    <Link to="/courseManager">Môn học</Link>
                    <Link to="/lession">Bài học</Link>
                </span>

                <span className={styles["header-icon"]}>
                    <a href="#">
                        <img
                            width="20px"
                            height="17.83px"
                            src={love}
                            alt=""
                        />
                    </a>
                    <a href="#">
                        <img
                            width="20px"
                            height="22px"
                            src={user}
                            alt=""
                        />
                    </a>
                </span>
            </header>

            <main className={styles.main}>
                <div className={styles.progress}>
                    <a href="#">Tất cả môn học</a>
                    <a href="#">Đã hoàn thành</a>
                    <a href="#">Chưa hoàn thành</a>
                </div>

                <div className={styles["project-container"]}>
                    {/* ----- Project 1: C ----- */}
                    <div className={styles.project}>
                        <h2>Lập trình C</h2>
                        <div className={styles.session}>
                            <img
                                height="24px"
                                width="24px"
                                src={roundIcon}
                                alt=""
                            />
                            <span> Session 01: Tổng quan về ngôn ngữ C</span>
                        </div>
                        <div className={styles.session}>
                            <img
                                height="24px"
                                width="24px"
                                src={roundIcon}
                                alt=""
                            />
                            <span> Session 02: Câu lệnh điều kiện</span>
                        </div>
                        <div className={styles.session}>
                            <img
                                height="24px"
                                width="24px"
                                src={roundIcon}
                                alt=""
                            />
                            <span> Session 03: Vòng lặp</span>
                        </div>
                        <div className={styles.session}>
                            <img
                                height="24px"
                                width="24px"
                                src={roundIcon}
                                alt=""
                            />
                            <span> Session 04: Chuỗi trong C</span>
                        </div>
                        <div className={styles.session}>
                            <img
                                height="24px"
                                width="24px"
                                src={roundIcon}
                                alt=""
                            />
                            <span> Session 05: Con trỏ</span>
                        </div>
                        <p>Xem thêm</p>
                    </div>

                    {/* ----- Project 2: CSS ----- */}
                    <div className={styles.project}>
                        <h2>CSS cơ bản</h2>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 01: Tổng quan về CSS</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 02: Nhúng CSS vào trang Web</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 03: Position</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 04: Flexbox</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 05: Animation</span>
                        </div>
                        <p>Xem thêm</p>
                    </div>

                    {/* ----- Project 3: JavaScript ----- */}
                    <div className={styles.project}>
                        <h2>JavaScript cơ bản</h2>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 01: Tổng quan ngôn ngữ JavaScript</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 02: Khai báo biến</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 03: Câu lệnh điều kiện</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 04: Vòng lặp</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 05: Mảng</span>
                        </div>
                        <p>Xem thêm</p>
                    </div>

                    {/* ----- Project 4: React ----- */}
                    <div className={styles.project}>
                        <h2>Lập trình với React.js</h2>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 01: Tổng quan về React.js</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 02: Props, State, Event</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 03: React hook</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 04: UI Framework</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 05: React Router</span>
                        </div>
                        <p>Xem thêm</p>
                    </div>

                    {/* ----- Project 5: Java ----- */}
                    <div className={styles.project}>
                        <h2>Lập trình với Java</h2>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 01: Tổng quan về ngôn ngữ Java</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 02: Khai báo biến</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 03: Câu lệnh điều kiện</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 04: Vòng lặp</span>
                        </div>
                        <div className={styles.session}>
                            <img src={roundIcon} height="24" width="24" alt="" />
                            <span> Session 05: Mảng</span>
                        </div>
                        <p>Xem thêm</p>
                    </div>

                    {/* ----- Project 6: C (trống) ----- */}
                    <div className={styles.project}>
                        <h2>Lập trình C</h2>
                        <div className={styles["none-project"]}>
                            <p>Chưa có bài học nào</p>
                        </div>
                    </div>
                </div>
            </main>

            <footer className={styles.footer}>
                <div className={styles["footer-container"]}>
                    <div className={styles["footer-box1"]}>
                        <p>
                            Chúng tôi cung cấp giải pháp học tập, giúp học sinh và sinh viên học tập
                            tốt hơn và hiệu quả hơn
                        </p>
                    </div>

                    <div className={styles["footer-box2"]}>
                        <h3>Danh mục</h3>
                        <a href="/category-manager">Môn học</a>
                        <a href="/subject-manager">Bài học</a>
                        <a href="#">Ghi chú</a>
                    </div>

                    <div className={styles["footer-box3"]}>
                        <h3>Hỗ trợ khách hàng</h3>
                        <a href="#">Tìm kiếm dịch vụ</a>
                        <a href="#">Điều khoản sử dụng</a>
                        <a href="#">Chính sách và điều khoản</a>
                    </div>
                </div>

                <div className={styles["icon-contact"]}>
                    <img src="/assets/icons/Twitter.png" alt="Twitter" width="16" height="16" />
                    <img src="/assets/icons/Facebook.png" alt="Facebook" width="16" height="16" />
                    <img src="/assets/icons/tiktok.png" alt="Tiktok" width="16" height="16" />
                    <img src="/assets/icons/Instagram.png" alt="Instagram" width="16" height="16" />
                </div>
            </footer>
        </div>
    );
}