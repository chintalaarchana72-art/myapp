import './Header.css'
export function Header() {
  const f1=()=>
{
  alert("hi");
}
  return (
    <div className='header'>
        <h1>Header</h1>
    <img src="flower2.jpeg" alt="not found" />
    <button onClick={f1}>click here</button>
        </div>

  );
}