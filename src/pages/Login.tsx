import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/Login.css"
import { Button, Checkbox, Form, Input, message } from "antd";

export const Login: React.FC = () => {
    const navigate = useNavigate();
  const onFinish = (values: never) => {
    const { email, password, remember } = values;

    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      message.warning("Chưa có tài khoản nào, vui lòng đăng ký trước!");
      return;
    }

    const user = JSON.parse(savedUser);
    if (email === user.email && password === user.password) {
      message.success("Đăng nhập thành công!");
      if (remember) {
        localStorage.setItem("rememberUser", JSON.stringify({ email, password }));
      } else {
        localStorage.removeItem("rememberUser");
      }
    navigate("/home");
    } else {
      message.error("Email hoặc mật khẩu không đúng!");
    }
  };

  return (
    <div className="login-container">
      <h1>Đăng nhập</h1>
      <p>Đăng nhập tài khoản để sử dụng hệ thống quản lý.</p>

      <Form
        name="loginForm"
        onFinish={onFinish}
        layout="vertical"
        initialValues={{ remember: false }}
      >
        <div className="form-group">
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Vui lòng nhập email!" },
              { type: "email", message: "Email không hợp lệ!" },
            ]}
          >
            <Input placeholder="Nhập email" />
          </Form.Item>
        </div>

        <div className="form-group">
          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[
              { required: true, message: "Vui lòng nhập mật khẩu!" },
              { min: 6, message: "Mật khẩu phải ít nhất 6 ký tự!" },
            ]}
          >
            <Input.Password placeholder="Nhập mật khẩu" />
          </Form.Item>
        </div>

        <div className="options">
          <Form.Item name="remember" valuePropName="checked" noStyle>
            <Checkbox className="remember">Nhớ tài khoản</Checkbox>
          </Form.Item>
          <a href="#" className="forgot-link">Quên mật khẩu?</a>
        </div>

        <Button type="primary" htmlType="submit" block>
          Đăng nhập
        </Button>

        <div className="register-link">
          Bạn chưa có tài khoản? <a href="/register">Đăng ký</a>
        </div>
      </Form>
    </div>
  );
};

export default Login;
