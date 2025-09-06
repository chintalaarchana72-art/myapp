import './Main.css'
export function Main(props) {
  return (
    <div className='main'>
        <h1>{props.name}</h1>
        <h1>{props.age}</h1>
            </div>
  );
}