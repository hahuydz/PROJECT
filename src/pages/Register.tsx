import React, { useState } from "react";
import "../css/Register.css"

const Register: React.FC = () => {
  const [lastname, setLastname] = useState("");
  const [firstname, setFirstname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!lastname || !firstname || !email || !password) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    if (password.length < 6) {
      alert("Mật khẩu phải ít nhất 6 ký tự!");
      return;
    }

    if (!agree) {
      alert("Bạn cần đồng ý với chính sách và điều khoản!");
      return;
    }

    const user = {
      fullname: lastname + " " + firstname,
      email,
      password,
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Đăng ký thành công!");
    // Điều hướng sang trang login (tuỳ theo router bạn dùng)
    window.location.href = "/login";
  };

  return (
    <div className="container">
      <h2>Đăng ký tài khoản</h2>
      <p>Đăng ký tài khoản để sử dụng dịch vụ</p>

      <form onSubmit={handleSubmit}>
        <div className="name-row">
          <div className="form-group">
            <input
              type="text"
              placeholder="Họ và tên đệm"
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              placeholder="Tên"
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <input
            type="password"
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>

        <div className="checkbox">
          <input
            type="checkbox"
            id="agree"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            required
          />
          <label htmlFor="agree">
            Bạn đồng ý với <a href="#">chính sách</a> và{" "}
            <a href="#">điều khoản</a>
          </label>
        </div>

        <button type="submit">Đăng ký</button>
      </form>

      <div className="login-link">
        Bạn đã có tài khoản? <a href="/login">Đăng nhập</a>
      </div>
    </div>
  );
};

export default Register;
