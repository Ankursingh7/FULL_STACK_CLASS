import { useState } from 'react'
function Button(){

  const [count, setCount] = useState(0)
  const handleButtonClick = () => setCount((count) => count + 1)
    return(
        <>
            <button
                type="button"
                className="counter"
                onClick={handleButtonClick}
                >
                Count is {count}
            </button>
        </>
    );
}

export default Button;