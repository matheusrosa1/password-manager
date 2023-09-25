import { FormValuesTypes } from './types';

type ServiceListProps = {
  services: FormValuesTypes[];
  onRemoveService: (index:number) => void,
};

function ServiceList({ services, onRemoveService }: ServiceListProps) {
  return (
    <div>
      {services.length > 0 ? (
        <div>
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
                {service.password}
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
