import React from 'react'
import Style from './app.module.css';
import Display from './components/Display';
import ButtonContainer from './components/ButtonContainer';
const App = () => {
  return (
    <div className={Style.calculator}>
   < Display/>
    < ButtonContainer/>
    </div>
  );
}

export default App
