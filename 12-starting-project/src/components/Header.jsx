import headerLogo from "../assets/quiz-logo.png"

export default function Header(){
    return (<header>
        <img src={headerLogo} alt="Header logo" />
        <h1>Quiz app</h1>
    </header>);
}