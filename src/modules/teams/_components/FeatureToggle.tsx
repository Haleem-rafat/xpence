import { P, Toggle } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import { EFeature } from 'shared/types';
import { selectInviteForm, updateInviteForm } from '../_store/teamsSlice';

interface FeatureToggleProps {
  title: string;
  storeKey: EFeature | EFeature[];
  description: string;
}

const FeatureToggle: React.FC<FeatureToggleProps> = ({ title, storeKey, description }) => {
  const dispatch = useAppDispatch();
  const isMulti = Array.isArray(storeKey);
  const inviteForm = useAppSelector(selectInviteForm);
  const isChecked = isMulti
    ? storeKey.every(key => inviteForm.Features.includes(key))
    : inviteForm.Features.includes(storeKey);

  const handleFeatureToggle: React.ChangeEventHandler<HTMLInputElement> = e => {
    const currentFeatures = [...inviteForm.Features];

    if (e.target.checked) {
      currentFeatures.push(...(isMulti ? storeKey : [storeKey]));
      dispatch(updateInviteForm({ Features: currentFeatures }));
    } else {
      dispatch(
        updateInviteForm({
          Features: currentFeatures.filter(
            item => !(isMulti ? storeKey : [storeKey]).includes(item),
          ),
        }),
      );
    }
  };

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex w-full flex-row">
        <P className="mr-auto capitalize">{title}</P>
        <Toggle onChange={handleFeatureToggle} checked={isChecked} />
      </div>
      <P small>{description} </P>
    </div>
  );
};

export default FeatureToggle;
