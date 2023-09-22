import { useState } from 'react';
/* import { FormValuesTypes } from './types'; */

type FormProps = {
  onCancel: () => void,
  /*   handleChange:
  (event:
  React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void, */

};

function Form({ onCancel }: FormProps) {
  const [service, setService] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [url, setUrl] = useState('');

  const isFormValid = service !== ''
  && login !== ''
  && password.length >= 8
  && password.length <= 16
  && /\d/.test(password)
  && /[a-zA-Z]/.test(password)
  && /[!@#$%^&*()_+{}[\]:;<>,.?~\\-]/.test(password);

  return (
    <div>
      <form>
        <label htmlFor="service">Nome do serviço</label>
        <input
          type="text"
          id="service"
          required
          value={ service }
          onChange={ (event) => setService(event.target.value) }
        />

        <label htmlFor="login">Login</label>
        <input
          type="text"
          id="login"
          required
          value={ login }
          onChange={ (event) => setLogin(event.target.value) }
        />

        <label htmlFor="password">Senha</label>
        <input
          type="password"
          id="password"
          required
          value={ password }
          onChange={ (event) => setPassword(event.target.value) }
        />

        <label htmlFor="url">URL</label>
        <input
          type="text"
          id="url"
          value={ url }
          onChange={ (event) => setUrl(event.target.value) }
        />

        <button type="submit" disabled={ !isFormValid }>Cadastrar</button>
        <button onClick={ onCancel }>Cancelar</button>
      </form>
    </div>
  );
}

export default Form;
