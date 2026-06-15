import "./EmailInput.css";

function EmailInput({ value, onChange, error }) {
  return (
    <div className="email-input-wrapper">
      <label htmlFor="email" className="email-input-label">
        E-mail
      </label>
      <input
        id="email"
        name="email"
        type="email"
        value={value}
        onChange={onChange}
        placeholder="Digite seu e-mail"
        className={`email-input-field ${error ? "email-input-error" : ""}`}
      />
      {error && <span className="email-input-message">{error}</span>}
    </div>
  );
}

export default EmailInput;
