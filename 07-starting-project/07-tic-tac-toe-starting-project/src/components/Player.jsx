import { useState } from "react";

export default function Player({ name, symbol, isActive, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [nameValue, setNameValue] = useState(name);


    function clickHandler() {
        setIsEditing(editing => !editing);

        if (isEditing) {
            onEdit(symbol, nameValue);
        }
    }

    function changeHandler(event) {
        setNameValue(event.target.value);
    }

    let nameElement = <span className="player-name">{nameValue}</span>;

    if (isEditing) {
        nameElement = <input type="text" required value={nameValue} onChange={changeHandler} />
    }

    return (
        <li className={isActive ? "active" : undefined}>
            <span className="player">
                {nameElement}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={clickHandler}>{isEditing ? "Save" : "Edit"}</button>
        </li>
    );
}