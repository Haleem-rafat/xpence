import { H1, P } from 'components';

const LoginDrawerHeader: React.FC<{ title: string; subscript?: string; subtitle: string }> = ({
  title,
  subscript,
  subtitle,
}) => {
  return (
    <div>
      <H1 bold>
        <span className="inline-block w-full text-center desktop:whitespace-nowrap">
          {title}&nbsp;
          {subscript && (
            <span className="text-base italic text-primary-aqua-green">{subscript}</span>
          )}
        </span>
      </H1>
      <P className="mt-3">
        <span className="inline-block w-full text-center">{subtitle}</span>
      </P>
    </div>
  );
};

export default LoginDrawerHeader;
