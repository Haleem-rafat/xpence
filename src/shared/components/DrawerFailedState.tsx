import { H2, Illustration, P } from 'components';

const DrawerFailedState = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <Illustration name="Failure" />
      <H2>Error fetching data</H2>
      <P>An unexpected error happened while fetching data</P>
    </div>
  );
};

export default DrawerFailedState;
