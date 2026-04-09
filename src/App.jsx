import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import 'flowbite';
import Home from './pages/home';
import Header from './components/header';
import LogIn from './pages/LogIn';
import Register from './pages/Register';
import AddAppointment from './pages/AddAppointment';
import AddDoctor from './pages/AddDoctor';
import AllDoctors from './pages/AllDoctors';
import DoctorDetails from './pages/DoctorDetails';
import MyAppointment from './pages/MyAppointment';
import AddDepartment from './pages/AddDepartment';

function App() {

  return (
    <>
      <BrowserRouter>
      <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<LogIn />} />
           <Route path='/register' element={<Register />} />
           <Route path='/addAppoinment' element={<AddAppointment />} />
           <Route path='/addDoctor' element={<AddDoctor />} />
           <Route path='/allDoctors' element={<AllDoctors />} />
           <Route path='/doctorDetails/:id' element={<DoctorDetails />} />
           <Route path='/myappoinment' element={<MyAppointment />} />
           <Route path='/addDepartment' element={<AddDepartment />} />
           
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
