export default function Input({ label, onChange, ...params }) {


    return (
        <p>
            <label>{label}</label>
            <input onChange={e => onChange(e)} {...params} />
        </p>
    );
}