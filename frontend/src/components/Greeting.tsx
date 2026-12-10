type GreetingProps = {
  name: string;
  greeting: string;
};

const Greeting = ({ name, greeting }: GreetingProps) => {
  return (
    <>
      <p>um espaço calmo para estudar</p>
      <p>olá, {name}! {greeting}!</p>
    </>
  );
};

export default Greeting;
