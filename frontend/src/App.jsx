import { useState } from 'react'
import CBC from './CBC.jsx'
import Home from './Home.jsx'
import Nav from './Nav.jsx'
import ParentComponent from './ParentComponent.jsx'
import Register from './Register.jsx'

const App = () => {
  return (
    <div>
       <Nav/>
       <Register/>
       <CBC/>
       <ParentComponent/>
           </div>
  )
}

export default App
