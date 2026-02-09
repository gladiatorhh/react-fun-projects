import { useRef, useState } from "react";

export default function Player() {
  const userNameInput = useRef();
  const [userName, setUserName] = useState("");

  function buttonClickHandler() {
    setUserName(userNameInput.current.value);
  }

  return (
    <section id="player">
      <h2>Welcome {userName.length === 0 ? "unknown entity" : userName}</h2>
      <p>
        <input ref={userNameInput} type="text" />
        <button onClick={buttonClickHandler}>Set Name</button>
      </p>
    </section>
  );
}
