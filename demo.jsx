import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import Loading from './lib/react-loading'

const types = ['balls', 'bars', 'bubbles', 'cubes', 'cylon', 'spin', 'spinningBubbles', 'spokes']

function App() {
  const [type, setType] = useState('balls')

  return (
    <div>
      <h1>react-loading</h1>
      <Loading type={type} color="#000" height={128} width={128} />
      <h3>loading animation:</h3>
      {types.map(item => (
        <label key={item}>
          <input name="type" type="radio" value={item} checked={type === item} onChange={() => setType(item)} />
          {item}
        </label>
      ))}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
