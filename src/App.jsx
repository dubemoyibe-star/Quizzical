import "./index.css"
import React from "react"

export default function App() {
const [isGameStarted, setisGameStarted] = React.useState(false)
const [questions, setQuestions] = React.useState([])
const [score, setScore] = React.useState(0)
const [isQuizOver, setIsQuizOver] = React.useState(false)
const [selectedAnswers, setSelectedAnswers] = React.useState({})

console.clear()
console.log(questions)

  function decodeHtml(html) {
  const txt = document.createElement("textarea")
  txt.innerHTML = html
  return txt.value
}

  function startQuiz() {
    setisGameStarted(true)
  }

  function handleSubmit() {
     let tempScore = 0
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === decodeHtml(question.correct_answer)) {
        tempScore++
      }
    })
    setScore(tempScore)
    setIsQuizOver(true)
  }
 
function handleChange(answer, qIndex) {
  setSelectedAnswers(prevAnswers => ({
    ...prevAnswers,
    [qIndex]: answer
  }))
}

function handleReset() {
  setIsQuizOver(false)
  setSelectedAnswers({})
  setScore(0)
  fetchData()
}

function fetchData() {
   fetch("https://opentdb.com/api.php?amount=5&category=9&difficulty=easy&type=multiple")
      .then(res => res.json())
      .then(data => {
        const formattedQuestions = data.results.map(question => {
          const options = [...question.incorrect_answers]
          const randomIndex = Math.floor(Math.random() * (options.length + 1))
          options.splice(randomIndex, 0, question.correct_answer)
          return {
            ...question,
            options: options
          }
        })
        setQuestions(formattedQuestions)
      })
}


 function Choices(props) {
  
    return (
        <>
          <h2>{props.question}</h2>
          <div className="answers-container">
            {props.options.map((option, i) => {
            const isCorrect = option === props.correctAnswer
            const isSelected = selectedAnswers[props.qIndex] === option
            let extraClass = ""
            if (isQuizOver) {
              if (isCorrect) {
                extraClass = "correct"
              } else if (isSelected && !isCorrect) {
                extraClass = "incorrect"
              }
            }
              
              return( 
              <label className={`option ${extraClass}`} key={i}>
                <input
                  type="radio"
                  name={`answer-${props.qIndex}`} 
                  onChange={() => handleChange(option, props.qIndex)}
                  value={option}
                  checked={isQuizOver ? false : selectedAnswers[props.qIndex] === option}
                  disabled={isQuizOver}
                />
                <span className="button">{option}</span>
              </label>
              )
      })}
          </div>
          </>
        )
      }

   const choices = questions.map((question, index )=> {
    return (
    <Choices 
      key={index}
      question={decodeHtml(question.question)}
      correctAnswer={decodeHtml(question.correct_answer)}
      options={(question.options).map(option => decodeHtml(option))}
      qIndex={index}    
    />
  ) 
   })


  React.useEffect(() => {
   fetchData()
  },[])


 const allAnswered = questions.length > 0 && questions.every((_, idx) => selectedAnswers[idx] !== undefined)

   return (
    <div className="app-container">
       { !isGameStarted ? <div className="start-test-container">
         <h1>Quizzical</h1>
         <p>Get yourself tested</p>
         <button 
         className="start-quiz-btn"
         onClick={startQuiz}
         >Start quiz</button>
      </div> : <div className="question-container">
        {choices}
        {
        !isQuizOver && isGameStarted && (
        <button 
        className="status-btn"
        onClick={handleSubmit}
        disabled={!allAnswered}
        >Submit Answers</button>
      )}

       { isGameStarted && isQuizOver && (
        <div className="results-section">
          <h3 className="score">Your Score: {score}/5</h3>
         <button className="status-btn" onClick={handleReset}>Play Again </button>
        </div> 
      )}
      </div>
      }
    </div>
      
   )
}

