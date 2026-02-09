import Button from "./Button.jsx";

export default function ProjectSidebar({ onAddProjectStart, projects, onSelect, selectedProjectId }) {
    return <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
        <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200">Your projects</h2>
        <div>
            <Button onClick={onAddProjectStart}>+ Add Project</Button>
        </div>
        <ul className="mt-8">
            {
                projects.map(p => {
                    let cssClasses = "w-full text-left p-2 rounded-sm my-1 hover:text-stone-200 hover:bg-stone-800"

                    if (p.id === selectedProjectId) {
                        cssClasses += " bg-stone-800 text-stone-200";
                    }
                    else {
                        cssClasses += "text-stone-400"
                    }

                    return (<li key={p.id}>
                        <button className={cssClasses}
                            onClick={() => onSelect(p.id)}>{p.title}</button>
                    </li>)
                })
            }
        </ul>
    </aside>;
}