import { useState } from 'react';
import './App.css';
import Form from './components/Form';
import Header from './components/Header';
/* import { FormValuesTypes } from './components/types'; */

/* const initialFormValues: FormValuesTypes = {
  serviceName: '',
  login: '',
  password: '',
  url: '',
}; */

function App() {
  const [isFormVisible, setFormVisible] = useState(false);

  function handleClick() {
    setFormVisible(true);
  }
  function handleFormCancel() {
    setFormVisible(false);
  }

  return (
    <div>
      <Header />
      {!isFormVisible && (
        <button onClick={ handleClick }>Cadastrar nova senha</button>
      )}
      {isFormVisible && <Form onCancel={ () => handleFormCancel } />}
    </div>
  );
}

export default App;
