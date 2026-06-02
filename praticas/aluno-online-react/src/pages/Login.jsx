import { useNavigate } from "react-router";

function Login() {
  const navigate = useNavigate();
  return (
    <>
      <h1>Login</h1>
      <input type="text" placeholder="Usuário" />
      <input type="password" placeholder="Senha" />
      <button onClick={() => navigate("/")}>Entrar</button>
    </>
  );
}

export default Login;
