import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";

function BirthDate({ birthDate }) {
  const { language } = useContext(LanguageContext);

  const currentDate = new Date();
  const age = currentDate.getFullYear() - birthDate.getFullYear();

  const messages = {
    he: `מזל טוב! אתה בן ${age}`,
    en: `Happy Birthday! You are ${age} years old`,
    fr: `Joyeux anniversaire ! Tu as ${age} ans`
  };

  return (
    <div>
      <p>{messages[language]}</p>

      <p>
        {birthDate.toLocaleDateString(language)}
      </p>

      <p>
        {currentDate.toLocaleDateString(language)}
      </p>
    </div>
  );
}

export default BirthDate;
