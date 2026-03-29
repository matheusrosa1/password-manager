/* import { useState } from 'react'; */
import { useState } from 'react';
import { FormValuesTypes } from './types';

type ServiceListProps = {
  services: FormValuesTypes[];
  onRemoveService: (index:number) => void,
};

function ServiceList({
  services, onRemoveService }: ServiceListProps) {
  const [isChecked, setIsChecked] = useState(false);

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };

  return (
    <div>
      {services.length > 0 ? (
        <div>
          <section>
            <label htmlFor="hiddenPassword">Esconder senhas</label>
            <input
              type="checkbox"
              name="hiddenPassword"
              id="hiddenPassword"
              checked={ isChecked }
              onChange={ handleCheckboxChange }
            />
          </section>
          <h2>Serviços Cadastrados</h2>
          <ul>
            {services.map((service, index) => (
              <li key={ index }>
                <a href={ service.url } target="_blank" rel="noopener noreferrer">
                  {service.service}
                </a>
                <br />
                Login:
                {' '}
                {service.login}
                <br />
                Senha:
                {' '}
                {isChecked ? '******' : service.password}
                <button data-testid="remove-btn" onClick={ () => onRemoveService(index) }>
                  X

                </button>

              </li>
            ))}
          </ul>

        </div>
      ) : null}
    </div>
  );
}
export default ServiceList;
