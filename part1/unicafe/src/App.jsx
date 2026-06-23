import { useState } from 'react'

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const StatisticsLine = ({text, value}) => <tr><td>{text}</td><td>{value}</td></tr>

const Statistics = (props) => {

  const calcAverage = () => (props.good + (props.bad * -1)) / props.total
  const calcPositive = () => props.good / props.total * 100 + '%'

  if (props.total === 0) {
    return (
      <tr>
        <th>
          No feedback given
        </th>
      </tr>
    )
  } 
  
  return (
    <>
      <StatisticsLine text={'good'} value={props.good}/>
      <StatisticsLine text={'neutral'} value={props.neutral}/>
      <StatisticsLine text={'bad'} value={props.bad}/>
      <StatisticsLine text={'total'} value={props.total}/>
      <StatisticsLine text={'average'} value={calcAverage()}/>
      <StatisticsLine text={'positive'} value={calcPositive()}/>
    </>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [total, setTotal] = useState(0)

  const handleGood = () => {
    const updatedGood = good + 1
    setGood(updatedGood)
    setTotal(updatedGood + neutral + bad)
  }  
  const handleNeutral = () => {
    const updatedNeutral = neutral + 1
    setNeutral(updatedNeutral)
    setTotal(updatedNeutral + good + bad)
  }  
  const handleBad = () => {
    const updatedBad = bad + 1
    setBad(updatedBad)
    setTotal(updatedBad + good + neutral)
  }

  return (
    <div>
      <h2>Give Feedback</h2>
      <Button onClick={handleGood} text='good'/>
      <Button onClick={handleNeutral} text='neutral'/>
      <Button onClick={handleBad} text='bad'/>
      <h2>Statistics</h2>
      <table>
        <tbody>
          <Statistics good={good} neutral={neutral} bad={bad} total={total}/>
        </tbody>
      </table>
    </div>
  )
}

export default App