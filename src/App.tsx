import { useState } from 'react';
import './App.css';
import Form from './components/Form';
import Header from './components/Header';
import { FormValuesTypes } from './components/types';
import ServiceList from './components/ServiceList';

/* const initialFormValues: FormValuesTypes = {
  serviceName: '',
  login: '',
  password: '',
  url: '',
};
 */
function App() {
  const [isFormVisible, setFormVisible] = useState(false);
  const [services, setServices] = useState<FormValuesTypes[]>([]);
  const [noServices, setNoServices] = useState(true);

  const handleClick = () => {
    setFormVisible(!isFormVisible);
  };

  const addService = (newService: FormValuesTypes) => {
    setServices([...services, newService]);
    setNoServices(false);
  };

  return (
    <div>
      <Header />
      {isFormVisible ? (
        <Form
          onCancel={ handleClick }
          onAddServices={ addService }
        />)
        : (<button onClick={ handleClick }>Cadastrar nova senha</button>)}
      {noServices ? <p>Nenhuma senha cadastrada</p>
        : null}
      <ServiceList services={ services } />
    </div>
  );
/*     <div>
      <Header />
      {isFormVisible ? (
        <Form
          onCancel={ handleClick }
          handleSubmit={ addService }
        />)
        : (<button onClick={ handleClick }>Cadastrar nova senha</button>)}
      {noServices && <p>Nenhuma senha cadastrada</p>}
      <ServiceList services={services}>
    </div>
  ); */
}

export default App;
