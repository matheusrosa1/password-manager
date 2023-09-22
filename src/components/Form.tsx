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

  function validatePassword(password: string): boolean {
    if (senha.length < 8 || senha.length > 16) {
      return false;
    }
  
    // Verifique se a senha contém pelo menos um número.
    if (!/[0-9]/.test(senha)) {
      return false;
    }
  
    // Verifique se a senha contém pelo menos uma letra (maiúscula ou minúscula).
    if (!/[a-zA-Z]/.test(senha)) {
      return false;
    }
  
    // Verifique se a senha contém pelo menos um caractere especial.
    if (!/[!@#$%^&*()_+{}\[\]:;<>,.?~\\-]/.test(senha)) {
      return false;
    }
  
    // Se a senha atender a todos os critérios, retorne true.
    return true;
  }
  }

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
