import { useRef } from "react";

import Input from "./Input";
import Modal from "./Modal.jsx";

export default function NewProject({ onAdd, onCancel }) {
    const title = useRef();
    const description = useRef();
    const dueDate = useRef();
    const modalRef = useRef();

    function saveHandler() {
        const titleValue = title.current.value;
        const descriptionValue = description.current.value;
        const dueDateValue = dueDate.current.value;
        if (titleValue.trim() === "" || descriptionValue.trim() === "" || dueDateValue.trim() === "") {
            modalRef.current.open();
            return;
        }

        onAdd({
            title: titleValue,
            description: descriptionValue,
            dueDate: dueDateValue,
        })
    }

    return (
        <>
            <Modal ref={modalRef}>
                <h2 className="text-xl font-bold text-stone-700 my-4">Invalid input</h2>
                <p className="text-stone-600 mb-2">
                    Ooops ... looks like you forgot to enter a value.
                </p>
                <p className="text-stone-600 mb-4">
                    Please make sure you provide a valid value for every input field.
                </p>
            </Modal>
            <div className="w-[35rem] mt-16">
                <menu className="flex items-center justify-end gap-4 my-4">
                    <li>
                        <button onClick={onCancel} className="text-stone-800 hover:text-stone-950">Cancel</button>
                    </li>
                    <li>
                        <button onClick={saveHandler} className="px-6 py2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950">Save</button>
                    </li>
                </menu>
                <div>
                    <Input type="text" ref={title} title="Title" />
                    <Input ref={description} title="Description" textarea />
                    <Input type="date" ref={dueDate} title="Due Date" />
                </div>
            </div>
        </>
    );
}