import React, { useEffect, useState } from 'react';

const Effect = () => {
    const [name, setName] = useState('')

  

    useEffect(()=>{
    //    axios
    // window 
    // html return
    },[])
    return (
        <div>
           
        {/* onChange value */}
        <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder='name' /><br /> <br />
       
      
        </div>
    );
};

export default Effect;