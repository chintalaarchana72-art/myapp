import { useState } from "react";

export function Form() {
    const [name,setName]=useState("archana")
    const fchange=(e)=>
    {
        setName(e.target.value);
    }
    const submit=()=>
    {
        alert(name)
    }
  return (
    <div>
        <form onSubmit={submit}>
            <label>Name:</label>
            <input type="text" value={name} onChange={fchange}/>"
            <input type="submit" value="Submit"/>
        </form>
    </div>
  );
}