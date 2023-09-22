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
  const [isButtonVisible, setButtonVisible] = useState(true);

  function handleClick() {
    setFormVisible(true);
    setButtonVisible(false);
  }

  return (
    <div>
      <Header />
      {isButtonVisible && (
        <button onClick={ handleClick }>Cadastrar nova senha</button>
      )}
      {isFormVisible && <Form handleClick={ () => handleClick } />}
    </div>
  );
}

export default App;
