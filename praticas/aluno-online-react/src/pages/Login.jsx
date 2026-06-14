import { useState } from "react";
import { Navigate, useNavigate } from "react-router";
import EmailInput from "../components/EmailInput";
import PasswordInput from "../components/PasswordInput";
import { useAuth } from "../contexts/AuthContext.jsx";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });
  const { autenticado, login } = useAuth();
  const navigate = useNavigate();

  function validateForm() {
    const nextErrors = { email: "", password: "" };
    if (!email.trim()) {
      nextErrors.email = "O campo de e-mail é obrigatório.";
    } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      nextErrors.email = "Informe um e-mail válido.";
    }

    if (!password.trim()) {
      nextErrors.password = "O campo de senha é obrigatório.";
    } else if (password.length < 6) {
      nextErrors.password = "A senha precisa ter ao menos 6 caracteres.";
    }

    setErrors(nextErrors);
    return !nextErrors.email && !nextErrors.password;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (validateForm()) {
      login({ email: email.trim(), nome: email.trim().split("@")[0] });
      navigate("/dashboard");
    }
  }

  if (autenticado) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <div className="login-card-header">
          <div className="login-brand">
            <div className="login-icon">🎓</div>
            <h1>Aluno Online</h1>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <EmailInput
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={errors.email}
          />

          <PasswordInput
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            error={errors.password}
          />

          <button type="submit" className="login-button">
            Entrar
          </button>
        </form>

        <p className="login-footer">© 2026. Todos os direitos reservados.</p>
      </div>
    </section>
  );
}

export default Login;
