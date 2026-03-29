import Header from "./Header/Header";
import Chat from "./Chat/Chat";
import Footer from "./Footer/Footer";
import "./App.less";
import ThemeToggle from "./ThemeToggle/ThemeToggle";

function App() {
  return (
    <div className="app">
      <Header />
      <ThemeToggle />
      <Chat />
      <Footer />
    </div>
  );
}

export default App;