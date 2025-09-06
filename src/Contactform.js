import { useState } from "react";

export function Contactform() {
    const [formdata,setFormData]=useState({name:"archana",phone:9985796590})
    
    const fchange=(e)=>
    {
        setFormData({...formdata,[e.target.name]:e.target.value});

    }
    
    
    const submit=()=>
    {
         alert(formdata.name,FormData.phone)
        
    }
  return (
    <div>
        <form onSubmit={submit}>
            <label>Name:</label>
            <input type="text" value={formdata.name} name="name" onChange={fchange}/><br/>
            <label>phone:</label>
            <input type="phone" value={formdata.phone} name="phone" onChange={fchange}/>
            <input type="submit" value="Submit"/>
        </form>
        <table border="1">
            <tr>
            <th>Name</th>
            <th>Phone</th>
            </tr>
              <tr>
                <td>{formdata.name}</td>
                <td>{formdata.phone}</td>
              </tr>
        </table>
    </div>
  );
}