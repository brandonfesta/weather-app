import { useSelector, useDispatch } from "react-redux"
import { decrement, increment, incrementByAmount } from "./features/counter/counterSlice"

function App() {
  const count = useSelector(state => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div>
      <div>
        <button onClick={() => dispatch(increment())}>Incrementa</button>
        <span>{count}</span>
        <button onClick={() => dispatch(decrement())}>Decrementa</button>
        <button onClick={() => dispatch(incrementByAmount(10))}>add 10</button>
      </div>
    </div>
  )
}

export default App
