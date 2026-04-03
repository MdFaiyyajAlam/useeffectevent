import { useState , useEffect, useEffectEvent} from 'react'

function Timer() {
  const [count, setcount] = useState(0)

  const tick = useEffectEvent(() => {
    console.log("count :", count);
    
    setcount((c) => c + 1)
  });

  useEffect(() => {
    const id = setInterval(() => {
      tick()
    }, 1000);

    return () => clearInterval(id)
  }, [])


  return (
    <div>
        <h1>Count: {count} </h1>
    </div>
  )
}

export default Timer