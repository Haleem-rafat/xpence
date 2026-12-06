import SVG from 'react-inlinesvg';

export interface IllustrationProps {
  name:
    | 'ContactsEmpty'
    | 'ConfirmPassCode'
    | 'CardPIN'
    | 'Document Required'
    | 'Delete'
    | 'Expence card Virtual'
    | 'Expence cart Virtual'
    | 'Empty card transactions'
    | 'Face ID'
    | 'Failure'
    | 'InvoicesEmpty'
    | 'ItemsEmpty'
    | 'LogIn'
    | 'LogoutConfirm'
    | 'PassCodeNotification'
    | 'Pin'
    | 'Report lost or stolen card'
    | 'Restore Settings'
    | 'Success'
    | 'Security'
    | 'socket two'
    | 'socket one'
    | 'Thank You'
    | 'TeamsEmpty'
    | 'Verify Email'
    | 'Verify Identity'
    | 'Virtual-1'
    | 'Virtual'
    | 'YouHaveGotPaid'
    | '404';
  width?: string;
  height?: string;
  className?: string;
}

export const Illustration = ({
  name,
  width = '300px',
  height = '300px',
  className = '',
}: IllustrationProps) => {
  return (
    <SVG
      cacheRequests
      src={`/assets/all-illustrations/${name}.svg`}
      style={{ width, height, maxWidth: '100%' }}
      className={className}
      loader={<div style={{ width, height }} />}
    />
  );
};
