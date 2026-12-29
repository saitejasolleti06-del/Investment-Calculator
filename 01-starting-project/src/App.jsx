
import React from 'react'
import Header from './Components/Header'
import UserInput from './Components/UserInput'
import Results from './Components/Results'

function App() {


   const [userInput, setUserInput] = React.useState({
        initialInvestment: 10000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10
    }) 
    
    
    function handleChange(index,value){
        setUserInput((prevState) => {
            return{
                ...prevState,
                [index]:value
            }
        }
    )
    }
    const inputIsValid=userInput.duration>0;
  return (
    <div id='header'>
      <Header />
      <UserInput  handleChange={handleChange} userInput={userInput} />
      {!inputIsValid && <p id='center'>Please enter a valid duration</p>}
      {inputIsValid && <Results input={userInput}/>}
    </div>
  
  )
}

export default App
