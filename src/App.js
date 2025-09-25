import { jsx as _jsx } from "react/jsx-runtime";
import { Routes, Route, HashRouter as Router, } from "react-router-dom";
import Map from "./Compoents/Map";
import "./index.css";
function App() {
    return (_jsx(Router, { children: _jsx(Routes, { children: _jsx(Route, { path: "/", element: _jsx(Map, {}) }) }) }));
}
export default App;
