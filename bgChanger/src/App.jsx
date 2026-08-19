import { useState } from 'react'

function App() {

  const [color,setColor] = useState("yellow");

  return (
    <>
     <div className='container-fluid min-vh-100' style={{backgroundColor: color}}>
      <div className='d-flex flex-column flex-md-row gap-2 p-2'>
        <button className='btn btn-primary ' onClick={() => {setColor("blue")}}>blue</button>
        <button className='btn btn-warning btn-sm' onClick={() => {setColor("yellow")}}>yellow</button>
        <button className='btn btn-info' onClick={() => {setColor("skyblue")}}>Sky</button>
        <button className='btn btn-warning' onClick={() => {setColor("Orange")}}>Orange</button>
        <button className='btn btn-success' onClick={() => {setColor("green")}}>Green</button>
        <button className='btn btn-danger' onClick={() => {setColor("red")}}>Red</button>
        <button className='btn btn-secondary' onClick={() => {setColor("gray")}}>Gray</button>
      </div>
     </div>
     
    </>
  )
}

export default App
