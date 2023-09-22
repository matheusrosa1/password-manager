import { useState } from 'react';
import { FormValuesTypes } from './types';

type FormProps = {
  formValues: FormValuesTypes,
  handleClick: () => void,
  handleChange:
  (event:
  React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void,

};

function Form({ formValues, handleClick, handleChange }: FormProps) {
  const { serviceName, login, password, url } = formValues;
  const [allowButton, setAllowButton] = useState(false);

  return (
    <div>
      <form>
        <label htmlFor="serviceName">Nome do serviço</label>
        <input
          type="text"
          id="serviceName"
          value={ serviceName }
          onChange={ (event) => handleChange(event) }
        />

        <label htmlFor="login">Login</label>
        <input
          type="text"
          id="login"
          value={ login }
          onChange={ (event) => handleChange(event) }
        />

        <label htmlFor="password">Senha</label>
        <input
          type="password"
          id="password"
          value={ password }
          onChange={ (event) => handleChange(event) }
        />

        <label htmlFor="url">URL</label>
        <input
          type="text"
          id="url"
          value={ url }
          onChange={ (event) => handleChange(event) }
        />

        <button>Cadastrar</button>
        <button onClick={ handleClick }>Cancelar</button>
      </form>
    </div>
  );
}

export default Form;
