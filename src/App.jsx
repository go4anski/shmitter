import {useState} from "react";
import './App.css'
import Navigation from "./components/Navigation.jsx";
import Body from "./components/Body.jsx";
import {ShmitterContext} from "./utils/context.js";

function App() {
  const [user, setUser] = useState({
    avatar: 'https://gravatar.com/avatar/HASH?d=robohash&s=100',
    name: 'Robot',
  })

  const [stats, setStats] = useState({
    followers: 42,
    following: 12,
  })

  const changeAvatar = url => {
    setUser({...user, avatar: url || user.avatar})
  }

  return (
    <div className="app">
      <ShmitterContext value={
        {
          user, stats, changeAvatar
        }
      }>
        <Navigation/>
        <Body/>
      </ShmitterContext>
    </div>
  )
}

export default App
