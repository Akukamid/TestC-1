import { useState } from 'react'
import LoginForm from './components/LoginForm'
import ReviewList from './components/ReviewList'

export default function App() {
  const [user, setUser] = useState(null)

  if (!user) {
    return <LoginForm onLogin={setUser} />
  }

  return (
    <div className="app">
      <header>
        <span>Welcome, {user.name}</span>
        <button onClick={() => setUser(null)}>Logout</button>
      </header>
      <ReviewList />
    </div>
  )
}
