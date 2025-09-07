import React from 'react';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';

// Componente principal App
const App = () => {
  const [loggedIn, setLoggedIn] = React.useState(false);

  const handleLogin = (user, pass) => {
    console.log('Usuario:', user, 'Contraseña:', pass);
    setLoggedIn(true);
  };

  return (
    <div>
      {loggedIn ? <Dashboard /> : <LoginForm onLogin={handleLogin} />}
    </div>
  );
};

export default App;