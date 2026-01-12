import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";

function ChooseLanguage() {
  const { language, setLanguage } = useContext(LanguageContext);

  return (
    <div>
      <h3>בחר שפה</h3>

      <select value={language} onChange={(e) => setLanguage(e.target.value)}>
        <option value="he">עברית</option>
        <option value="en">English</option>
        <option value="fr">Français</option>
      </select>
    </div>
  );
}

export default ChooseLanguage;
