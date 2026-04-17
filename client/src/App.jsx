import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {

  const [users, setUsers] = useState([]);

  //fetch the users
  useEffect(() => {
    axios.get('http://localhost:8000/api/users').then((response) => {
      setUsers(response.data.data);
    }).catch((error) => {
      console.error('Error fetching users:', error);
    });
  },[])

  return (
    <>
      <h1>Users</h1>
      <div>
        {users.map((user) => (
          <div key={user._id}>
            <h2>Name:{user.name}</h2>
            <p>Email:{user.email}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default App
