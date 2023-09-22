import { useState } from 'react';
import './App.css';
import Form from './components/Form';
import Header from './components/Header';
import { FormValuesTypes, IntialConditionType } from './components/types';

const initialFormValues: FormValuesTypes = {
  serviceName: '',
  login: '',
  password: '',
  url: '',
};

function App() {
  const [formVisible, setFormVisible] = useState(false);

  function handleClick() {
    setFormVisible(true);
  }

  return (
    <div>
      <Header />
      {!formVisible && (
        <button onClick={ handleClick }>Cadastrar nova senha</button>
      )}
      {formVisible && (
        <Form />
      )}
    </div>
  );
}

export default App;
