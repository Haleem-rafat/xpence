import React from 'react';
import './index.css';
import { toast } from 'react-toastify';

import { Icon } from '../icon';

type typeValues = 'success' | 'error';

// export interface SnackbarProps {
//   text: string
//   type: typeValues
// }

export const Snackbar = (text: string, type: typeValues): JSX.Element => {
  switch (type) {
    case 'success':
      return SuccessSnackbar(text);
    case 'error':
      return ErrorSnackbar(text);
    default:
      return SuccessSnackbar(text);
  }
};

export const SuccessSnackbar = (text: string) => {
  return (
    <React.Fragment>
      {toast.success(text, {
        icon: <Icon name="mark" className="text-soft-white" />,
        style: {
          backgroundColor: '#03D8C3',
        },
      })}
    </React.Fragment>
  );
};

export const ErrorSnackbar = (text: string) => {
  return (
    <React.Fragment>
      {toast.error(text, {
        icon: <Icon name="danger" className="text-soft-white" />,
        style: {
          backgroundColor: '#CF3333',
        },
      })}
    </React.Fragment>
  );
};

export const useShowSnackbar = () => {
  return ({ isShow, text, type }: { isShow: boolean; text: string; type: 'success' | 'error' }) => {
    if (isShow) {
      if (type === 'success') {
        SuccessSnackbar(text);
      } else {
        ErrorSnackbar(text);
      }
    }
  };
};
