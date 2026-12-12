import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>
       <Card user = 'Aman Singh' age = {10} img = 'https://images.unsplash.com/photo-1791754818409-0efe9cdf0a69?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
       <Card user = 'Sumesh Tiwari' age = {30} img='https://images.unsplash.com/photo-1796813402251-f25b19c9bdcd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
       <Card user = 'Naman Chaturvedi' age = {20} img = 'https://images.unsplash.com/photo-1722301014812-6888744f6335?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
       <Card user = 'Shubham Mishra' age = {22} img = 'https://images.unsplash.com/photo-1791395026489-5dd13c81403c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D'/>
       <Card user = 'Lalit shukla' age = {23} img = 'https://images.unsplash.com/photo-1791395387476-3a0e7ed6205b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D'/>
       <Card user = 'Harshu yadav' age = {19} img='https://plus.unsplash.com/premium_photo-1795637584865-f0da2dbbac77?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>

       <Card user = 'Laxmi Shukla' age = {23} img= 'https://images.unsplash.com/photo-1796813402251-f25b19c9bdcd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' />
    </div>
  )
}


export default App
