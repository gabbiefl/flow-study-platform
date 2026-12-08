import { useEffect, useState } from "react";

const StatusServidor = () => {
  const [status, setStatus] = useState("carregando...");

  useEffect(() => {
    async function buscar() {
      try {
        const response = await fetch("http://localhost:3333/health");
        const data = await response.json();

        setStatus(data.status);
      } catch {
        setStatus("sem conexão");
      }
    }
    buscar();
  }, []);

  return <p> Servidor: {status}</p>;
};

export default StatusServidor;
