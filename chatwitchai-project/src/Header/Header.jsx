import "./Header.less";
import Logo from "../assets/Logo.png";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <img src={Logo} alt="Logo" />
      </div>
      <div className="title">
        <h1>
          <span className="first">Fun</span>
          <span className="code">&lt;/&gt;</span>
          <span className="second">Chat</span>
        </h1>
        <p className="subtitle">Ваш AI ассистент</p>
      </div>
    </header>
  );
}

export default Header;