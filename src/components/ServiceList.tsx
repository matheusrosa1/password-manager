import { FormValuesTypes } from './types';

function ServiceList({ services }: { services: FormValuesTypes[] }) {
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
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
export default ServiceList;
