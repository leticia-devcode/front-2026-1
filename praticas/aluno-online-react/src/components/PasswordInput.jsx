import "./PasswordInput.css";

function PasswordInput({ value, onChange, error }) {
  return (
    <div className="password-input-wrapper">
      <label htmlFor="password" className="password-input-label">
        Senha
      </label>
      <input
        id="password"
        name="password"
        type="password"
        value={value}
        onChange={onChange}
        placeholder="Digite sua senha"
        className={`password-input-field ${error ? "password-input-error" : ""}`}
      />
      {error && <span className="password-input-message">{error}</span>}
    </div>
  );
}

export default PasswordInput;
