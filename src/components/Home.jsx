import style from "./Home.module.css";
const Home = ({ words }) => {
  return (
    <div>
      <h2 className={style.subtitle}>home component</h2>
      <h3>{words}</h3>
    </div>
  );
};

export default Home;
