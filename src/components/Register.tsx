import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../css/Register.css";
import { AxiosError } from "axios";

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  agree: boolean;
};

export default function RegisterForm() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ mode: "onTouched" });

  const onSubmit = async (data: FormValues) => {
    setServerError(null);
    try {
      const payload = {
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        email: data.email.trim().toLowerCase(),
        password: data.password,
        createdAt: new Date().toISOString(),
      };

      await axios.post("http://localhost:3001/users", payload);
      setSuccess(true);
      setTimeout(() => navigate("/login", { replace: true }), 1200);
    } catch (error) {
  const err = error as AxiosError<{ message?: string }>;
  setServerError(
    err.response?.data?.message || err.message || "Lỗi khi kết nối server"
  );
}
  };

  return (
    <div className="rf-page">
      <div className="rf-card" role="region" aria-label="form đăng ký">
        <div className="rf-title">Đăng ký tài khoản</div>
        <div className="rf-sub">Đăng ký tài khoản để sử dụng dịch vụ</div>

        {success && <div className="success">Đăng ký thành công — chuyển về trang đăng nhập...</div>}
        {serverError && <div className="server-error">{serverError}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="row">
            <div className="input">
              <label>Họ và tên đệm</label>
              <input
                type="text"
                {...register("firstName", { required: "Họ và tên đệm không được để trống" })}
              />
              {errors.firstName && <div className="error">{errors.firstName.message}</div>}
            </div>

            <div className="input">
              <label>Tên</label>
              <input type="text" {...register("lastName", { required: "Tên không được để trống" })} />
              {errors.lastName && <div className="error">{errors.lastName.message}</div>}
            </div>
          </div>

          <div className="input">
            <label>Email</label>
            <input
              type="email"
              {...register("email", {
                required: "Email không được để trống",
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email không đúng định dạng" },
              })}
            />
            {errors.email && <div className="error">{errors.email.message}</div>}
          </div>

          <div className="input">
            <label>Mật khẩu</label>
            <input
              type="password"
              {...register("password", { required: "Mật khẩu không được để trống", minLength: { value: 8, message: "Mật khẩu tối thiểu 8 ký tự" } })}
            />
            {errors.password && <div className="error">{errors.password.message}</div>}
          </div>

          <div className="input">
            <label>Xác nhận mật khẩu</label>
            <input
              type="password"
              {...register("confirmPassword", {
                required: "Xác nhận mật khẩu không được để trống",
                validate: (val) => val === watch("password") || "Mật khẩu không trùng khớp",
              })}
            />
            {errors.confirmPassword && <div className="error">{errors.confirmPassword.message}</div>}
          </div>

          <div className="checkbox-row">
            <input id="agree" type="checkbox" {...register("agree", { required: "Bạn phải đồng ý điều khoản" })} />
            <label htmlFor="agree" style={{ fontSize: 13, color: "#374151" }}>
              Bạn đồng ý với <a className="link" href="/terms">chính sách và điều khoản</a>
            </label>
          </div>
          {errors.agree && <div className="error">{errors.agree.message}</div>}

          <button className="btn" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Đang gửi..." : "Đăng ký"}
          </button>
        </form>

        <div className="footer">
          Bạn đã có tài khoản? <Link to="/login" className="link">Đăng nhập</Link>
        </div>
      </div>
    </div>
  );
}
