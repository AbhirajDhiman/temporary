import { useEffect, useState } from "react";

const CRIMSON = "#ED2553";
const ROLL_NUMBER = "Pruthisr0715";
const DEMO_PASSWORD = "jaisairam@15";
const REGISTER_EMAIL_DOMAIN = "@uofcincinnati.com";

const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700;900&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .auth-input input:-webkit-autofill,
  .auth-input input:-webkit-autofill:focus {
    -webkit-box-shadow: 0 0 0 1000px transparent inset !important;
    -webkit-text-fill-color: inherit !important;
    transition: background-color 9999s ease-in-out 0s;
  }
`;

export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [regUser, setRegUser] = useState("");
  const [regPass, setRegPass] = useState("");
  const [regPassRep, setRegPassRep] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [showRegPass, setShowRegPass] = useState(false);
  const [showRegPassRep, setShowRegPassRep] = useState(false);
  const [focused, setFocused] = useState({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    setError("");
    setSuccess("");
  }, [mode]);

  const handleFocus = (id) => setFocused((prev) => ({ ...prev, [id]: true }));
  const handleBlur = (id, value) => {
    if (!value) {
      setFocused((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const normalizedUser = loginUser.trim();
    if (!normalizedUser || !loginPass) {
      setError("Roll number and password are required.");
      return;
    }

    if (normalizedUser !== ROLL_NUMBER || loginPass !== DEMO_PASSWORD) {
      setError("Only Authorized roll number and password can sign in.");
      return;
    }

    setSuccess("Authentication successful. Redirecting to dashboard...");
    setTimeout(() => onLogin(normalizedUser), 220);
  };

  const handleRegisterSubmit = (event) => {
    event.preventDefault();
    setError("");

    const email = regUser.trim().toLowerCase();
    if (!email || !regPass || !regPassRep) {
      setError("All register fields are required.");
      return;
    }

    if (!email.endsWith(REGISTER_EMAIL_DOMAIN)) {
      setError(`Register email must end with ${REGISTER_EMAIL_DOMAIN}.`);
      return;
    }

    if (regPass !== regPassRep) {
      setError("Passwords do not match.");
      return;
    }

    setSuccess("Email accepted. Use the login sample credentials to sign in.");
  };

  const lifted = (id, value) => focused[id] || value.length > 0;

  return (
    <>
      <style>{GLOBAL_STYLES}</style>
      <div className="min-h-screen overflow-hidden bg-[#0d0d0d] px-4 py-6 text-white">
        <div className="pointer-events-none fixed inset-0" aria-hidden>
          <div className="absolute right-[-120px] top-[-120px] h-[420px] w-[420px] rounded-full bg-[#ED2553]/10 blur-[100px]" />
          <div className="absolute bottom-[-100px] left-[-80px] h-[320px] w-[320px] rounded-full bg-[#ED2553]/8 blur-[90px]" />
        </div>

        <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-[460px] items-center justify-center">
          <div className="absolute left-1/2 top-1/2 h-[30px] w-[95%] -translate-x-1/2 -translate-y-[calc(50%-10px)] rounded-[10px] bg-white/50" />

          <div className="relative w-full overflow-hidden rounded-[10px] bg-white text-black shadow-[0_16px_70px_rgba(0,0,0,0.45)]">
            <div className="absolute right-4 top-4 z-20">
              <button
                type="button"
                onClick={() => setMode((prev) => (prev === "login" ? "register" : "login"))}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ED2553] text-white shadow-[0_10px_25px_rgba(237,37,83,0.3)] transition-transform duration-300 hover:scale-105"
                aria-label="Toggle authentication mode"
              >
                <span className={`relative block h-5 w-5 transition-transform duration-300 ${mode === "register" ? "rotate-45" : "rotate-0"}`}>
                  <span className="absolute left-1/2 top-1/2 h-[18px] w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
                  <span className="absolute left-1/2 top-1/2 h-0.5 w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
                </span>
              </button>
            </div>

            <div className="relative min-h-[560px]">
              <div
                className={`absolute inset-0 p-8 sm:p-12 transition-all duration-300 ease-out ${
                  mode === "login" ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0 pointer-events-none"
                }`}
              >
                <PanelTitle label="LOGIN" color={CRIMSON} />

                <form onSubmit={handleLoginSubmit} className="mt-2">
                  <FloatingInput
                    id="name"
                    label="Roll Number"
                    type="text"
                    value={loginUser}
                    onChange={setLoginUser}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    isFocused={!!focused.name}
                    spinColor={CRIMSON}
                    placeholder="ROLL NUMBER"
                  />

                  <FloatingInput
                    id="pass"
                    label="Password"
                    type={showLoginPass ? "text" : "password"}
                    value={loginPass}
                    onChange={setLoginPass}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    isFocused={!!focused.pass}
                    spinColor={CRIMSON}
                    placeholder="Enter password"
                    canTogglePassword
                    isPasswordVisible={showLoginPass}
                    onTogglePassword={() => setShowLoginPass((prev) => !prev)}
                  />

                  <div className="mx-auto mt-8 h-[68px] w-[60%] min-w-[180px]">
                    <RippleButton
                      type="submit"
                      label="GO"
                      borderColor="rgba(0,0,0,0.15)"
                      labelColor={CRIMSON}
                      rippleColor={CRIMSON}
                    />
                  </div>
                </form>

                {error ? <p className="mt-3 text-center text-sm text-[#d91e18]">{error}</p> : null}
                {success ? <p className="mt-3 text-center text-sm text-[#126e3a]">{success}</p> : null}

                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className="mt-5 w-full text-center text-[15px] text-black/40 transition-colors hover:text-[#ED2553]"
                >
                  Need an account? Open register
                </button>
              </div>

              <div
                className={`absolute inset-0 bg-[#ED2553] p-8 text-white sm:p-12 transition-all duration-300 ease-out ${
                  mode === "register" ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0 pointer-events-none"
                }`}
              >
                <PanelTitle label="REGISTER" color="#fff" />

                <form onSubmit={handleRegisterSubmit} className="mt-2">
                  <FloatingInput
                    id="regu"
                    label="Email"
                    type="text"
                    value={regUser}
                    onChange={setRegUser}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    isFocused={!!focused.regu}
                    spinColor="#fff"
                    white
                    placeholder={`name${REGISTER_EMAIL_DOMAIN}`}
                  />

                  <FloatingInput
                    id="regp"
                    label="Password"
                    type={showRegPass ? "text" : "password"}
                    value={regPass}
                    onChange={setRegPass}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    isFocused={!!focused.regp}
                    spinColor="#fff"
                    white
                    canTogglePassword
                    isPasswordVisible={showRegPass}
                    onTogglePassword={() => setShowRegPass((prev) => !prev)}
                  />

                  <FloatingInput
                    id="rep2"
                    label="Repeat Password"
                    type={showRegPassRep ? "text" : "password"}
                    value={regPassRep}
                    onChange={setRegPassRep}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    isFocused={!!focused.rep2}
                    spinColor="#fff"
                    white
                    canTogglePassword
                    isPasswordVisible={showRegPassRep}
                    onTogglePassword={() => setShowRegPassRep((prev) => !prev)}
                  />

                  <div className="mt-8 h-[68px]">
                    <RippleButton
                      type="submit"
                      label="NEXT"
                      borderColor="rgba(255,255,255,0.65)"
                      labelColor="#ffffff"
                      rippleColor="rgba(255,255,255,0.9)"
                    />
                  </div>
                </form>

                {/* <p className="mt-4 text-sm text-white/90">
                  Registration is a visual preview. Use the login sample credentials.
                </p> */}

                {error ? <p className="mt-3 text-sm text-white">{error}</p> : null}
                {success ? <p className="mt-3 text-sm text-white">{success}</p> : null}

                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="mt-5 w-full text-center text-[15px] text-white/85 transition-colors hover:text-white"
                >
                  Back to login
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function PanelTitle({ label, color }) {
  return (
    <div className="relative mb-1 text-[30px] font-black uppercase tracking-[3px] sm:text-[34px]" style={{ color }}>
      <span className="absolute left-[-28px] top-0 h-full w-[5px] rounded-full" style={{ background: color }} />
      {label}
    </div>
  );
}

function FloatingInput({
  id,
  label,
  type,
  value,
  onChange,
  onFocus,
  onBlur,
  isFocused,
  spinColor,
  white,
  placeholder,
  canTogglePassword,
  isPasswordVisible,
  onTogglePassword,
}) {
  const raised = isFocused || value.length > 0;

  return (
    <div className="auth-input relative mt-7 h-[66px] w-full">
      <span className="absolute bottom-0 left-0 z-[3] h-px w-full" style={{ background: white ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.12)" }} />
      <span
        className="absolute bottom-0 left-0 z-[4] h-px transition-all duration-300 ease-out"
        style={{ background: spinColor, width: isFocused ? "100%" : 0 }}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 z-[2] transition-all duration-300 ease-out"
        style={{
          top: raised ? 0 : 14,
          fontSize: raised ? 13 : 22,
          lineHeight: raised ? "15px" : "52px",
          fontWeight: 300,
          color: white ? "rgba(255,255,255,0.88)" : "rgba(0,0,0,0.72)",
        }}
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={raised ? placeholder : ""}
        onChange={(event) => onChange(event.target.value)}
        onFocus={() => onFocus(id)}
        onBlur={() => onBlur(id, value)}
        className="absolute bottom-0 left-0 z-[5] h-[44px] w-full border-0 bg-transparent outline-none"
        style={{
          paddingRight: canTogglePassword ? 42 : 0,
          fontFamily: "'Roboto',sans-serif",
          fontSize: 20,
          fontWeight: 300,
          color: white ? "#fff" : "rgba(0,0,0,0.82)",
          caretColor: spinColor,
        }}
      />

      {canTogglePassword ? (
        <button
          type="button"
          onClick={onTogglePassword}
          className="absolute right-0 top-[20px] z-[6] inline-flex h-6 w-8 items-center justify-center"
          aria-label={isPasswordVisible ? "Hide password" : "Show password"}
        >
          <EyeIcon color={white ? "rgba(255,255,255,0.95)" : "rgba(0,0,0,0.6)"} crossed={!isPasswordVisible} />
        </button>
      ) : null}
    </div>
  );
}

function EyeIcon({ color, crossed }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M1.5 12C3.6 7.8 7.3 5.5 12 5.5C16.7 5.5 20.4 7.8 22.5 12C20.4 16.2 16.7 18.5 12 18.5C7.3 18.5 3.6 16.2 1.5 12Z" stroke={color} strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.2" stroke={color} strokeWidth="1.8" />
      {crossed ? <path d="M4 20L20 4" stroke={color} strokeWidth="1.8" /> : null}
    </svg>
  );
}

function RippleButton({ type = "button", label, borderColor, labelColor, rippleColor }) {
  const [ripples, setRipples] = useState([]);
  const [pressed, setPressed] = useState(false);

  const handleClick = (event) => {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const id = Date.now();

    setRipples((prev) => [...prev, { id, x: event.clientX - rect.left, y: event.clientY - rect.top }]);
    setPressed(true);

    window.setTimeout(() => {
      setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
      setPressed(false);
    }, 600);
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      className="relative h-full w-full overflow-hidden rounded-[4px] border-[3px] bg-transparent font-black tracking-[2px] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-[1px] active:scale-[0.98]"
      style={{
        borderColor,
        color: labelColor,
        boxShadow: pressed ? "0 0 0 0 rgba(0,0,0,0)" : "none",
      }}
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="pointer-events-none absolute left-0 top-0 rounded-full"
          style={{
            marginLeft: ripple.x,
            marginTop: ripple.y,
            width: 0,
            height: 0,
            transform: "translate(-50%, -50%)",
            background: rippleColor,
            opacity: 0.2,
            animation: "ripple-btn 0.6s cubic-bezier(0.4,0,0.2,1) forwards",
          }}
        />
      ))}

      <span className="relative z-[2] opacity-100 transition-opacity duration-200">
        {label}
      </span>
    </button>
  );
}
