import Input from "./Input.jsx";

export default function UserInputs({ onChange, values }) {
    console.log(values)
    return (
        <section id="user-input">
            <div className="input-group">
                <Input label="initial investment" type="number" onChange={e => onChange(e, "initialInvestment")} value={values["initialInvestment"]} />
                <Input label="annual investment" type="number" onChange={e => onChange(e, "annualInvestment")} value={values["annualInvestment"]} />
            </div>
            <div className="input-group">
                <Input label="expected return" type="number" onChange={e => onChange(e, "expectedReturn")} value={values["expectedReturn"]} />
                <Input label="duration" type="number" onChange={e => onChange(e, "duration")} value={values["duration"]} />
            </div>
        </section>
    );
}