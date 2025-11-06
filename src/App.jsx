import { useEffect, useState } from "react";
import { Route, Routes, Link } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import About from "./components/About";
import NotFound from "./components/NotFound";
import style from "./App.module.css";
import Users from "./components/Users";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1 className="subtitle">root component</h1>

      <nav>
        <ul>
          {/* rutas relativas a la raiz */}
          <Link to="home" className={style.home}>
            <li>Home</li>
          </Link>
          <Link to="about" className={style.about}>
            <li>About</li>
          </Link>
          <Link to="users" className={style.users}>
            <li>Users</li>
          </Link>
        </ul>

        {/* rutas absolutas */}
        {/* <Link to="/home">Home</Link>
        <Link to="/proyects">Proyects</Link>
        <Link to="/about">About</Link> */}
      </nav>

      <Routes>
        {/* rutas absolutas
        <Route path="/home" element={<Home words="welcome to home" />} />
        <Route path="/proyects" element={<Proyects />} />
        <Route path="/about" element={<About />} /> */}

        {/* rutas relativas a la raiz */}
        <Route path="home" element={<Home words="welcome to home" />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
        <Route path="users" element={<Users />} />
      </Routes>
    </div>
  );
}

export default App;
