

import { useImperativeHandle, useRef } from "react";
import Button from "./Button.jsx";
import { createPortal } from "react-dom";

export default function Modal({ children, ref }) {
    const dialogRef = useRef();

    useImperativeHandle(ref, () => {
        return {
            open() {
                dialogRef.current.showModal();
            }
        }
    });


    return createPortal(
        (<dialog ref={dialogRef} className="backdrop:bg-stone-900/90 p-4 rounded-md shadow-md">
            {children}
            <form method="dialog" className="mt-4 text-right">
                <Button>Close</Button>
            </form>
        </dialog>),
        document.querySelector("#modal-root")
    );
}