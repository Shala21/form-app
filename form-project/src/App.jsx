import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Confirm from "./pages/Confirm";
import Success from "./pages/Success";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/confirm" element={<Confirm />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
