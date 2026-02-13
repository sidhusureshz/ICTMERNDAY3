import { useState } from 'react'
import './App.css'
import NavBar from './assets/components/NavBar'
import { Routes, Route } from 'react-router-dom'
import Add from './assets/components/Add'
import View from './assets/components/View'

function App() {
  const [students, setStudents] = useState([])

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }])
  }

  return (
    <>
      <NavBar />
      <Routes>
        <Route path='/add' element={<Add addStudent={addStudent} />} />
        <Route path='/view' element={<View students={students} />} />
      </Routes>
    </>
  )
}

export default App
