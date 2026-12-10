import Courses from './Pages/Courses';
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import NotFound from './Components/NotFound';
import MasterLayouts from './Components/Layouts/MasterLayouts';
import SimpleLayouts from './Components/Layouts/SimpleLayouts';
import CourseDetails from './Pages/CourseDetails';

export default function App() {
  return (
    <Routes>
      <Route element={<MasterLayouts />}>
        <Route path="/" element={<Home />} />
        <Route path="About" element={<About />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/:id" element={<CourseDetails />} />
      </Route>
      <Route element={<SimpleLayouts />}>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
