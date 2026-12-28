import Button from "./components/Button";
import Card from "./components/Card";
import Greeting from "./components/Greeting";
import PageHeader from "./components/PageHeader";
import ServerStatus from "./components/ServerStatus";
import TextField from "./components/TextField";
import { useState } from "react";

const App = () => {
  const [email, setEmail] = useState("");
  return (
    <>
      <PageHeader title="planejamento" icon="✦" />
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
    </>
  );
};

export default App;
