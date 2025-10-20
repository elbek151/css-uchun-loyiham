import { Routes, Route } from "react-router-dom";
import Navbar from './components/navbar/Navbar';
import CreateUser from "./pages/createUser/CreateUser";
import AllUser from './pages/allUser/AllUser';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="createuser" element={<CreateUser />} />
        <Route path="alluser" element={<AllUser />} />
      </Routes>
    </div>
  );
}

export default App;
