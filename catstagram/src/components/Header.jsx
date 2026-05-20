function Header({ setView }) {
  return (
    <header className="header">
      <h1>Catstagram</h1>

      <nav>
        <button onClick={() => setView("feed")}>
          Home
        </button>

        <button onClick={() => setView("profile")}>
          Profile
        </button>
      </nav>
    </header>
  );
}

export default Header;