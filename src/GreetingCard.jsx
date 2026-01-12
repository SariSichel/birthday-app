import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";

function GreetingCard({ text }) {
  const { language } = useContext(LanguageContext);

  return (
    <div style={{ border: "1px solid black", margin: "8px", padding: "8px" }}>
      <p>{text}</p>
      <small>language: {language}</small>
    </div>
  );
}

export default GreetingCard;
