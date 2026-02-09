import { useState } from "react";

import TabButton from "./TabButton";
import Section from "./Section.jsx";
import Tabs from "./Tabs.jsx";

import { EXAMPLES } from "../data";

export default function Examples() {
    const [selectedTopic, setSelectedTopic] = useState();

    function handleClick(clickedButton) {
        setSelectedTopic(clickedButton);
    }

    const tabButtons = (
        <>
            <TabButton isActive={selectedTopic === "components"} onClick={() => handleClick("components")}>Components</TabButton>
            <TabButton isActive={selectedTopic === "jsx"} onClick={() => handleClick("jsx")}>JSX</TabButton>
            <TabButton isActive={selectedTopic === "props"} onClick={() => handleClick("props")}>Props</TabButton>
            <TabButton isActive={selectedTopic === "state"} onClick={() => handleClick("state")}>State</TabButton>
        </>
    );

    return (
        <Section title="Examples" id="examples">
            <Tabs tabs={tabButtons}>
                {(!selectedTopic) ?
                    <p>Please select a topic</p>
                    :
                    (<div id="tab-content">
                        <h3>{EXAMPLES[selectedTopic].title}</h3>
                        <p>{EXAMPLES[selectedTopic].description}</p>
                        <pre>
                            <code>{EXAMPLES[selectedTopic].code}</code>
                        </pre>
                    </div>)}
            </Tabs>

        </Section>
    );
}