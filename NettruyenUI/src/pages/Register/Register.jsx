import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.scss";

const Register = () => {
  const cardRef = useRef(null);
  const navigate = useNavigate();
  useEffect(() => {
    if (cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("register submit");
  };
  return (
    <div className="register-page">
      <div className="register-card" ref={cardRef}>
        <button
          type="button"
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Quay lại
        </button>
        <h1>Đăng ký</h1>
        <form onSubmit={handleSubmit} className="register-form">
          <div className="input-group">
            <span className="input-icon">👤</span>
            <input type="text" placeholder="Tên đăng nhập" required />
          </div>
          <div className="input-group">
            <span className="input-icon">✉️</span>
            <input type="email" placeholder="Email" required />
          </div>
          <div className="input-group">
            <span className="input-icon">🔒</span>
            <input type="password" placeholder="Mật khẩu" required />
          </div>
          <button type="submit">Đăng ký</button>
        </form>
        <div className="register-helper">
          <span>Đã có tài khoản?</span>
          <a href="/login">Đăng nhập</a>
        </div>
      </div>
    </div>
  );
};

export default Register;
