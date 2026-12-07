type SaudacaoProps = {
  nome: string;
  periodo: string;
};

const Saudacao = ({ nome, periodo }: SaudacaoProps) => {
  return (
    <>
      <p>um espaço calmo para estudar</p>
      <p>olá, {nome}! {periodo}!</p>
    </>
  );
};

export default Saudacao;
