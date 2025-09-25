import {
  Routes,
  Route,
  HashRouter as Router,
  Navigate,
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
