import React from 'react'
import investmentCalculatorLogo from '../assets/investment-calculator-logo.png';


const Header = () => {
  return (
    <div>
      <img src={investmentCalculatorLogo} alt="Investment Calculator Logo" />
      <h1>Investment Calculator</h1>
    </div>
  )
}

export default Header
