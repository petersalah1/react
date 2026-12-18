import Home from './Pages/Home';
import About from './Pages/About';
import Courses from './Pages/Courses';
import { Route, Routes } from 'react-router-dom';
import MasterLayout from './Components/Layouts/MasterLayout';
import NotFound from './Pages/NotFound';
import CourseDetails from './Pages/CourseDetails';
import Users from './Pages/Users';

export default function App() {
  return (
    <Routes>
      <Route element={<MasterLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/users" element={<Users />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path='*' element={<NotFound />} />
      </Route>
    </Routes>
  );
}
