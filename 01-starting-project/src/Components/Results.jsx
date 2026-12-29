import React from 'react'
import {calculateInvestmentResults,formatter} from '../util/investment'
const Results = ({input}) => {

    const resultsData=calculateInvestmentResults(input);
    const intialInvestment = resultsData[0].valueEndOfYear-resultsData[0].interest-resultsData[0].annualInvestment;
  return (
    <table id='result'>
        <thead>
            <tr>
                <th>Year</th>
                <th>Investment Value</th>
                <th>Interest (year)</th>
                <th>Total Interest</th>
                <th>Invested capital</th>
            </tr>
        </thead>
        <tbody>
            {resultsData.map(data=>{

                const total_interest=data.valueEndOfYear-data.annualInvestment*data.year-intialInvestment;
                const totalAmount = data.valueEndOfYear-total_interest;
                return <tr key={data.year}>
                    <td>{data.year}</td>
                    <td>{formatter.format(data.valueEndOfYear)}</td>
                    <td>{formatter.format(data.interest)}</td>
                    <td>{formatter.format(total_interest)}</td>
                    <td>{formatter.format(totalAmount)}</td>
                </tr>
            })}
        </tbody>

    </table>
  )
}

export default Results
