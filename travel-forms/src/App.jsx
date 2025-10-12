import './App.css'
import TravelExplorerForm from './components/TravelExplorerForm.jsx'
import MemoryAlbumForm from './components/MemoryAlbumForm.jsx'

function App() {
  return (
    <div style={{ fontFamily: 'Poppins, system-ui, sans-serif', padding: '20px 12px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', margin: '0 0 16px 0' }}>Travel Explorer & Memory Album</h1>
        <p style={{ textAlign: 'center', color: '#555', margin: '0 0 24px 0' }}>
          Search destinations and save your favorite travel moments.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 16 }}>
          <div>
            <TravelExplorerForm />
          </div>
          <div>
            <MemoryAlbumForm />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
