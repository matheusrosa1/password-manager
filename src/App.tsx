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

  const handleClick = () => {
    setFormVisible(!isFormVisible);
  };

  return (
    <div>
      <Header />
      {isFormVisible ? (
        <Form
          onCancel={ handleClick }
        />)
        : (<button onClick={ handleClick }>Cadastrar nova senha</button>)}
    </div>
  );
}

export default App;
