import React, { useState } from 'react'
import axios from "axios"
import './App.css'

const App = () => {

  const[user,setUser] = useState([])

    const downloadData=async ()=>{

       const response = await axios.get("https://picsum.photos/v2/list?page=1&limit=100")

        const result = await response.data;

        console.log(result);
        setUser(result)

      

    }

    
        
  return (
    <div className='parent'>
      <h1>IMAGE GALLERY</h1>

        <button onClick={downloadData} >load image</button>


      <div className='child'>
{user.map((usrr) => {
  return (
    <div key={usrr.id} className='rddd'>
      
       
       <img src={usrr.download_url} alt="image not load" />
       <h2>{usrr.author}</h2>
    </div>
  )
})}

      </div>



    </div>
  )
}

export default App