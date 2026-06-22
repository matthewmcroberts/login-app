import React from 'react'
import "./Button.css"

const Button = ({handleSubmit, name}) => {
  return (
    <button onClick={handleSubmit}>{name}</button>
  )
}

export default Button