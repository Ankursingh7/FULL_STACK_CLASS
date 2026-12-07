import './App.css'
import Button from './button.jsx'

function App() {
  function App(){
    const obj = {
      name:"ABC",
      job:"XYZ"
    }
  }
  return (
    <>
    <section id="center">
      <Button class={"counter"} obj={obj}/>
      <Button/>
      <Button/>
      <Button/>
    </section>
    </>
  );
}

export default App
