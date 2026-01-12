import GreetingCard from "./GreetingCard";

function GreetingsList({ greetings }) {
  return (
    <div>
      <h3>ברכות</h3>

      {greetings.map((greeting, index) => (
        <GreetingCard key={index} text={greeting} />
      ))}
    </div>
  );
}

export default GreetingsList;
