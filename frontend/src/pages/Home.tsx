import ServerStatus from "../components/ServerStatus";
import TextField from "../components/TextField";
import Button from "../components/Button";
import Card from "../components/Card";
import Greeting from "../components/Greeting";

import { useState } from "react";
import { Link } from "react-router";

const Home = () => {
  const [email, setEmail] = useState("");

  return (
    <>
      <h1 className="font-heading text-accent">flow</h1>
      <Greeting name="Gabriela" greeting="Bom dia" />
      <ServerStatus />
      <Card>
        <Button variant="primary">começar</Button>
        <Button variant="soft">pular pausa</Button>
        <TextField
          label="e-mail"
          placeholder="você@email.com"
          value={email}
          onChange={setEmail}
        />
      </Card>
      <nav className="flex flex-col gap-4">
        <Link to="/planning">planejamento</Link>
        <Link to="/study">estudos</Link>
        <Link to="/habits">habitos</Link>
        <Link to="/exercise">exercícios</Link>
        <Link to="/settings">configurações</Link>
      </nav>
    </>
  );
};

export default Home;
