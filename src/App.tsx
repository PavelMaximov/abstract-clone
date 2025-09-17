import Layout from "./layouts/Layout";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} /> 
        <Route path="about" element={<div>About Page</div>} />
      </Route>
    </Routes>                                                                         
  );
}

export default App;