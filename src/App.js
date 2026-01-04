
import { useState } from 'react';
import './App.css';
import { Card } from './components/Card';



function App() {

  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Mary Doe',
      age: '30',
      avatar: '/imagenes/avatar 01.jpg'
    },

    {
      id: 2,
      name: 'Jane Doe',
      age: '25',
      avatar: '/imagenes/avatar .02.jpg'
    },

    {
      id: 3,
      name: 'Jack Doe',
      age: '20',
      avatar: '/imagenes/avatar .03.avif'
    },

    {
      id: 4,
      name: 'Jill Doe',
      age: '35',
      avatar: '/imagenes/avatar .04.jpg'
    }

  ]);

  
  const handleClearList = () => {
    setUsers([])
  }
  return (
    <div className="Wrapper">
      <Card users={users} clearList = {handleClearList}/>
      
    </div>
  ); 
}


export default App;
