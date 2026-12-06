import useLocalStorage from './useLocalstorage';
import { useAppSelector } from './useStore';

export const useCurrentName = () => {
  const [storedUserId] = useLocalStorage('userId');
  const { userId, userName } = useAppSelector(state => state.cards.createCardForm);

  return userId === storedUserId ? 'self' : (userName as string);
};
