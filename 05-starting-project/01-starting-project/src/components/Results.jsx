import { calculateInvestmentResults,formatter } from "../util/investment.js"


export default function Results({ values }) {
    const results = calculateInvestmentResults(values);
    console.log(results);
    return (
        <section>
            <table id="result">
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Investment Value</th>
                        <th>Interest(Year)</th>
                        <th>Total Interest</th>
                        <th>Invested Capital</th>
                    </tr>
                </thead>
                <tbody>
                    {results.map(result => <tr>
                        <td>{formatter.format(result.year)}</td>
                        <td>{formatter.format(result.valueEndOfYear)}</td>
                        <td>{formatter.format(result.annualInvestment * result.interest)}</td>
                        <td>{formatter.format(result.interest)}</td>
                        <td>{formatter.format(result.annualInvestment)}</td>
                    </tr>)}
                </tbody>
            </table>
        </section>
    );
}