function Sidebar({ setActive }) {
  return (
    <div className="sidebar">
      <h2>Menu</h2>
      <button onClick={() => setActive("login")}>Login</button>
      <button onClick={() => setActive("register")}>Register</button>
      <button onClick={() => setActive("forms")}>Forms</button>
      <button onClick={() => setActive("validation")}>Validation</button>
      <button onClick={() => setActive("textarea")}>Textarea</button>
      <button onClick={() => setActive("table")}>Table</button>
    </div>
  );
}

export default Sidebar;