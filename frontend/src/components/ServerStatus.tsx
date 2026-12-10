import { useEffect, useState } from "react";

const ServerStatus = () => {
  const [status, setStatus] = useState("carregando...");

  useEffect(() => {
    async function fetchStatus() {
      try {
        const response = await fetch("http://localhost:3333/health");
        const data = await response.json();

        setStatus(data.status);
      } catch {
        setStatus("sem conexão");
      }
    }
    fetchStatus();
  }, []);

  return <p> Servidor: {status}</p>;
};

export default ServerStatus;
