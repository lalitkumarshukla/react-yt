import React from 'react'
import Card from './components/card'
import Nav from './components/nav'


const user = 'harsh'
const age = 10
const App = () => {
  return (
    <div>
      <Nav/>
     <Card/>
     <Card/>
     <Card/>
     <Card/>
     <Card/>
     <Nav/>
    </div>
  )
}

export default App
