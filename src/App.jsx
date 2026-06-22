import Login from './components/Login/Login';
import CreateAccount from './components/CreateAccount/CreateAccount';
import { Route, Routes } from 'react-router-dom';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/auth/login" element={<Login />} />
      <Route path="/auth/create" element={<CreateAccount />} />
    </Routes>
  )
}

export default App;