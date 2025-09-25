import {
  Routes,
  Route,
  HashRouter as Router,
} from "react-router-dom";
import Map from "./Compoents/Map";
import "./index.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Map />}/>
      </Routes>
    </Router>
  )
}

export default App
