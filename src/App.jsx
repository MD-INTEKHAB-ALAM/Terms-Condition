import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TermsCondition from './components/TermsConditon'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TermsCondition/>
    </>
  )
}

export default App
