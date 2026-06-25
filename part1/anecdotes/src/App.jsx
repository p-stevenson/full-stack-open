import { useState } from 'react'

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const Votes = ({votes}) => <p>has {votes} votes</p>

const TopAnecdote = ({votes, anecdotes}) => {

  const mostVotes = Object.keys(votes).reduce((a, b) => votes[a] > votes[b] ? a : b)
  return (
    <>
      <q>{anecdotes[mostVotes]}</q>
      <p>It has {votes[mostVotes]} votes</p>
    </>
  )
}

const App = () => {

  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
   
  const [selected, setSelected] = useState(0)

  const [votes, setVote] = useState({'0':0, '1':0, '2':0, '3':0, '4':0, '5':0, '6':0, '7':0})

  const addVote = () => {
    const copy = {...votes}
    copy[selected.toString()] += 1
    setVote(copy)
  }

  const handleSelection = () => setSelected(Math.floor(Math.random() * 8)) 

  return (
    <div>
      <h1>Anecdote of the Day</h1>
      <q>
        {anecdotes[selected]} 
      </q>
      <Votes votes={votes[selected]}/>
      <Button onClick={handleSelection} text='next anecdote'/>
      <Button onClick={addVote} text='vote'/>
      <h2>Anecdote with most votes:</h2>
      <TopAnecdote votes={votes} anecdotes={anecdotes}/>
    </div>
  )
}

export default App