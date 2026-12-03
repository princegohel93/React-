
import './App.css'
import Card from './components/card.jsx'
function App() {
  return (
    <>
      <h1 className='bg-gray-700 p-4 rounded-xl'>
        Tailwind Test
      </h1>

      <Card
        img="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500"
        imgAlt="Person"
        eyebrow="Beautiful Places"
        title="Explore the World"
        url="https://www.google.com"
        pricing="Starting from $100"
      />
    </>
  )
}

export default App
