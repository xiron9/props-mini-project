import { useState } from "react";
import { data } from "./data";  // Add curly braces for named import
import Tours from "./components/Tours";
import './index.css';

const App = () => {
  const [tours, setTours] = useState(data);
  
  function removetour(id) {
    const newtours = tours.filter(tour => tour.id !== id);
    setTours(newtours);
  }
  
  function refreshTours() {
    setTours(data);
  }

  return (
    <div className="App">
      <Tours tours={tours} removetour={removetour} refreshTours={refreshTours} />
    </div>
  )
}

export default App