import {useState} from "react";
import './App.css'
import Navigation from "./components/Navigation.jsx";
import Body from "./components/Body.jsx";

function App() {
  const [user, setUser] = useState({
    avatar: 'https://gravatar.com/avatar/HASH?d=robohash&s=100',
    name: 'Robot',
  })

  const [stats, setStats] = useState({
    followers: 42,
    following: 12,
  })

  return (
    <div className="app">
      <Navigation user={user}/>
      <Body user={user} stats={stats}/>
    </div>
  )
}

export default App
