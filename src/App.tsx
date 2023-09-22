import { useState } from 'react';
import './App.css';
import Form from './components/Form';
import Header from './components/Header';
import { FormValuesTypes } from './components/types';

const initialFormValues: FormValuesTypes = {
  serviceName: '',
  login: '',
  password: '',
  url: '',
};

function App() {
  const [isFormVisible, setFormVisible] = useState(false);
  const [formValues, setFormValues] = useState<FormValuesTypes>(initialFormValues);

  const handleClick = () => {
    setFormVisible(!isFormVisible);
  };
  function validatePassword(initialFormValues.password: string): boolean {

  }

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { id, value } = event.target;
    setFormValues({
      ...formValues,
      [id]: value,
    });
    console.log('Nome da Propriedade: ', id);
    console.log('Valor da Propriedade: ', value);
  }

  return (
    <div>
      <Header />
      {isFormVisible ? (
        <Form
          formValues={ formValues }
          handleClick={ handleClick }
          handleChange={ (event) => handleChange(event) }
        />)
        : (<button onClick={ handleClick }>Cadastrar nova senha</button>)}
    </div>
  );
}

export default App;
