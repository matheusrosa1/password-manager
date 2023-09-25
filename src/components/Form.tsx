import { useState } from 'react';
import { FormValuesTypes } from './types';

/* const initialFormValues: FormValuesTypes = {
  service: '',
  login: '',
  password: '',
  url: '',
};
 */
type FormProps = {
  onAddServices: (service: FormValuesTypes) => void,
  onCancel: () => void,
/*   onAddService: (service: FormValuesTypes) => void, */
};

function Form({ onCancel, onAddServices }: FormProps) {
  const [service, setService] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [url, setUrl] = useState('');

  /*   function listServices(array: FormValuesTypes[]) {
    return (
      <div>
        {array.length === 0 && <p>nenhuma senha cadastrada</p>}
        {array.map((serv) => (
          key={serv.name}
          { serv }
        }
      </ul>
    );
  } */

  const isFormValid = service !== ''
  && login !== ''
  && password.length >= 8
  && password.length <= 16
  && /\d/.test(password)
  && /[a-zA-Z]/.test(password)
  && /[!@#$%^&*()_+{}[\]:;<>,.?~\\-]/.test(password);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (isFormValid) {
      const newService: FormValuesTypes = {
        service,
        login,
        password,
        url,
      };
      onAddServices(newService);
      onCancel();
    }
  };

  const validClassName = 'valid-password-check';
  const invalidClassName = 'invalid-password-check';

  function senhaComprimentoMinimo(senha: string): string {
    return senha.length >= 8 ? validClassName : invalidClassName;
  }

  function senhaComprimentoMaximo(senha: string): string {
    if (senha.length >= 8 && senha.length <= 16) {
      return validClassName;
    }
    return invalidClassName;
  }

  function senhaContemLetraENumero(senha: string): string {
    return /[0-9]/.test(senha) && /[a-zA-Z]/.test(senha)
      ? validClassName
      : invalidClassName;
  }

  function senhaContemCaractereEspecial(senha: string): string {
    const caracteresEspeciais = '!@#$%^&*()_+{}[]:;<>,.?~-';
    return [...senha].some((char) => caracteresEspeciais.includes(char))
      ? 'valid-password-check'
      : 'invalid-password-check';
  }

  return (
    <div>
      <form onSubmit={ handleSubmit }>
        <label htmlFor="service">Nome do serviço</label>
        <input
          type="text"
          id="service"
          value={ service }
          onChange={ (event) => setService(event.target.value) }
        />

        <label htmlFor="login">Login</label>
        <input
          type="text"
          id="login"
          value={ login }
          onChange={ (event) => setLogin(event.target.value) }
        />

        <label htmlFor="password">Senha</label>
        <input
          type="password"
          id="password"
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

        <button
          type="submit"
          disabled={ !isFormValid }
        >
          Cadastrar

        </button>
        <button onClick={ onCancel }>Cancelar</button>
      </form>
      <section>
        <h4>Validação da senha</h4>
        <ul>
          <li
            className={ senhaComprimentoMinimo(password) }
          >
            Possuir 8 ou mais caracteres

          </li>
          <li className={ senhaComprimentoMaximo(password) }>
            Possuir até 16 caracteres

          </li>
          <li className={ senhaContemLetraENumero(password) }>
            Possuir letras e números

          </li>
          <li className={ senhaContemCaractereEspecial(password) }>
            Possuir algum caractere especial

          </li>
        </ul>
      </section>
    </div>
  );
}

export default Form;
