import ChooseLanguage from "./ChooseLAnguage"
import BirthDate from "./BirthDate";
import GreetingsList from "./GreetingsList";

function App() {
  const birthDate = new Date("2015-11-20");

  const greetings = [
    "מזל טוב!",
    "שתהיה לך שנה נהדרת",
    "עד 120!"
  ];

  return (
    <div>
      <h1>Birthday App 🎂</h1>

      <ChooseLanguage />

      <BirthDate birthDate={birthDate} />

      <GreetingsList greetings={greetings} />
    </div>
  );
}

export default App;
