import { useState } from "react";

export default function NewTask({ onAdd }) {
    const [text, setText] = useState("");
    function changeHandler(event) {
        setText(event.target.value)
    }

    function saveHandler() {
        if (text.trim() === "") {
            return;
        }
        onAdd(text);
        setText("");
    }
    return (
        <div className="flex items-center gap-4">
            <input type="text" className="w-64 px-2 py-1 rounded-sm bg-stone-200" value={text} onChange={changeHandler} />
            <button className="text-stone-700 font-semibold hover:text-stone-950" onClick={saveHandler}>Add Task</button>
        </div>);
}