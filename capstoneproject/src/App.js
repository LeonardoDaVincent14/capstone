import { Navigate } from "react-router-dom";
import LoginRegistration from './Components/Login&Registration/LoginRegistration.jsx';
import { BrowserRouter , Routes, Route } from 'react-router-dom';
import PersonalAcademic from './Components/Navbar/PersonalAcademic.jsx';
import SituationalQuest from './Components/Navbar/SituationalQuest.jsx';
import About from './Components/Navbar/About.jsx';
import Contact from './Components/Navbar/Contact.jsx';
import Layout from './Layout.jsx';
import Home from './Components/Navbar/Home.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>

      
        <Route path="/" element={<Navigate to="/login" replace />} />

      
        <Route path="/login" element={<LoginRegistration />} />

        {/* lahat ng page ay under Layout navbar */}
        <Route path="/" element={<Layout />}>
          <Route path="Home" element={<Home />} />
          <Route path="About" element={<About />} />
          <Route path="Contact" element={<Contact />} />
          <Route path="PersonalAcademic" element={<PersonalAcademic />} />
          <Route path="SituationalQuest" element={<SituationalQuest />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
