import React, { useEffect, useState } from 'react'

const App = () => {
  const [message, setMessage] = useState('')

  const fetchMessage = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND}/message`, {
        method: "GET"
      })
      const data = await res.json();
      setMessage(data.message)
    } catch (error) {
      console.log(`Error in fetching msg`, error)
    }
  }

  useEffect(() => {
    fetchMessage()
  })
  return (
    <>
      <h1>Started</h1>
      <h3>{message}</h3>
    </>
  )
}

export default App