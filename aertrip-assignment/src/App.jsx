import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Flights from './screens/flight/Flight';
import Hotels from './screens/hotels/Hotels';
import Visa from './screens/visa/Visa';
import Holidays from './screens/holidays/Holidays';


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Flights />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/visa" element={<Visa />} />
          <Route path="/holidays" element={<Holidays />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;