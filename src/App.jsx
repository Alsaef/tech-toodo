import React, { useState } from 'react';
import Effect from './Effect';
// javascript
const App = () => {
  //javascript

  const [name, setName] = useState('')
  const [adress, setAdress] = useState('')
  const [email, setEmail] = useState('')
  const [toods, setToods] = useState([])
  const formSubmit = (e) => {
    e.preventDefault()

    let newToodos = { name, adress, email }

    setToods([...toods, newToodos])

    console.log(toods);
  }


  // return html,null,any type data
  return (
    <div>
      <h2>Toods</h2>

      <form onSubmit={formSubmit}>
        {/* onChange value */}
        <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder='name' /><br /> <br />
        <input value={adress} onChange={(e) => setAdress(e.target.value)} type="text" placeholder='adress' /> <br /> <br />
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="text" placeholder='email' /> <br /> <br />
        <button type="submit">submit</button>
      </form>

      <div>
        {toods.map((value,index)=>(
          <p key={index}>{value.name} | {value.adress} | {value.email}</p>
        ))}
  
      </div>
    </div>
  );
};

export default App;