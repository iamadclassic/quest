import React from 'react'
import "./question.css";
function Question(props) {
  return (
    <div className='first'>
    <h1 className='best'>{props.question}</h1>
      
        <input type='radio' name={props.name} value='Madrid' />
        <label>{props.option1} </label> <br></br>
        <input type='radio' name={props.name} value='Berlin'></input>
        <label>{props.option2}</label><br></br>
        <input type='radio' name={props.name} value='Rome'></input>
        <label>{props.option3}</label><br></br>
         <input type='radio' name={props.name} value='Paris'></input>
         <label>{props.option4}</label>
    
    </div>
  )
}

export default Question
