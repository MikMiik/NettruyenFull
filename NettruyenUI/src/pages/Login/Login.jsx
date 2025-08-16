import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.scss";

const Login = () => {
  const cardRef = useRef(null);
  const navigate = useNavigate();
  useEffect(() => {
    if (cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("login submit");
  };
  return (
    <div className="login-page">
      <div className="login-card" ref={cardRef}>
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Quay lại
        </button>
        <h1>Đăng nhập</h1>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <span className="input-icon">👤</span>
            <input type="text" placeholder="Tên đăng nhập" required />
          </div>
          <div className="input-group">
            <span className="input-icon">🔒</span>
            <input type="password" placeholder="Mật khẩu" required />
          </div>
          <button type="submit">Đăng nhập</button>
        </form>
        <div className="login-helper">
          <span>Bạn chưa có tài khoản?</span>
          <a href="/register">Đăng ký ngay</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
