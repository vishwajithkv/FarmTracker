import { useState } from "react";

function Login({ onLogin }) {
  const [role, setRole] = useState("Farmer");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function changeRole(nextRole) {
    setRole(nextRole);
    setUsername("");
    setPassword("");
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const loginName = username.trim();
    if (role === "Farmer") {
      if (loginName !== "farmer" || password !== "farmer123") {
        setError("Check your username and password.");
        return;
      }
    } else {
      if (!/^\d+$/.test(loginName) || password !== "worker123") {
        setError("Enter a phone number and use password worker123.");
        return;
      }
    }
    onLogin(role, loginName);
  }

  let usernameLabel = "Username";
  let usernamePlaceholder = "Enter your username";
  if (role === "Worker") {
    usernameLabel = "Phone number";
    usernamePlaceholder = "Enter your phone number";
  }

  return (
    <main className="mx-auto grid min-h-[78vh] max-w-5xl items-center gap-12 px-5 py-12 md:grid-cols-2 md:gap-20">
      <section>
        <p className="eyebrow">A little less paperwork</p>
        <h1 className="mt-5 text-4xl leading-tight font-bold tracking-tight sm:text-5xl">Hard work.<br />Clear payments.</h1>
        <p className="mt-6 max-w-sm text-base leading-7 text-stone-500">Keep farm work and payments in one place. Record the work, see what’s owed, and stay up to date.</p>
        <div className="mt-8 flex flex-wrap gap-2 text-xs font-semibold text-emerald-800">
          <span className="rounded-full bg-emerald-100 px-3 py-2">Planting</span>
          <span className="rounded-full bg-emerald-100 px-3 py-2">Grafting</span>
          <span className="rounded-full bg-emerald-100 px-3 py-2">Harvesting</span>
          <span className="rounded-full bg-emerald-100 px-3 py-2">General work</span>
        </div>
      </section>
      <section className="card">
        <h2 className="text-2xl font-bold">Welcome back</h2>
        <p className="mt-2 text-sm text-stone-500">Choose your role to get started.</p>
        <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl bg-stone-100 p-1">
          {["Farmer", "Worker"].map((item) => {
            let className = "rounded-lg px-4 py-2.5 text-sm font-semibold text-stone-500";
            if (role === item) {
              className = "rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-emerald-800 shadow-sm";
            }
            return <button key={item} type="button" aria-pressed={role === item} onClick={() => changeRole(item)} className={className}>{item}</button>;
          })}
        </div>
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <label className="label">{usernameLabel}<input className="field" value={username} onChange={(event) => setUsername(event.target.value)} placeholder={usernamePlaceholder} autoComplete="username" required /></label>
          <label className="label">Password<input className="field" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" autoComplete="current-password" required /></label>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button className="button w-full">Log in as {role.toLowerCase()}</button>
        </form>
        <div className="mt-6 border-t border-stone-100 pt-5 text-xs leading-6 text-stone-500">
          <p>Farmer: farmer / farmer123</p>
          <p>Worker: your phone number / worker123</p>
        </div>
      </section>
    </main>
  );
}

export default Login;
