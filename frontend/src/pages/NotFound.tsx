import PageHeader from "../components/PageHeader";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <div>
      <PageHeader title="página não encontrada" icon="?" />
      <Link to="/">voltar para a página inicial</Link>
    </div>
  );
};

export default NotFound;
