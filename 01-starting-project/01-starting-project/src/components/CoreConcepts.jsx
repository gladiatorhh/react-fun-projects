import CoreConcept from "./CoreConcept.jsx";
import Section from "./Section.jsx";

import { CORE_CONCEPTS } from "../data.js";

export default function CoreConcepts() {
    return (
        <Section title="Time to get started!" id="core-concepts">
            <ul>
                {CORE_CONCEPTS.map(c => <CoreConcept key={c.title} {...c} />)}
            </ul>
        </Section>
    );
}