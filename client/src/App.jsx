import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home'; // Import the Home Page
import AddIdea from './components/AddIdea';
import IdeaList from './components/IdeaList';
import Login from './components/Login';

function App() {
  return (
    <div>
      <Navbar />
      
      {/* Routes decide which page to show */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddIdea />} />
        <Route path="/explore" element={<IdeaList />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App;










