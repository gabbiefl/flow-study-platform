import Saudacao from "./components/Saudacao";
import StatusServidor from "./components/StatusServidor";

const App = () => {
  return (
    <>
      <h1>Flow</h1>
      <Saudacao nome="Gabriela" periodo="Bom dia" />
      <StatusServidor/>
    </>
  );
};

export default App;
