import { useQueryClient } from '@tanstack/react-query';
import {
  AvatarContainer,
  Button,
  ConfirmPasswordStep,
  Drawer,
  H2,
  H3,
  Icon,
  IconProps,
  Skeleton,
  SkeletonType,
} from 'components';
import { ErrorSnackbar, SuccessSnackbar } from 'components/snackBar';
import { useAppDispatch, useAppSelector } from 'hooks';
import { Teams } from 'modules/teams/_api';
import { IBusinessPerson } from 'modules/teams/_api/teams.types';
import { resetEditForm, selectEditForm, updateEditForm } from 'modules/teams/_store/teamsSlice';
import { useEffect, useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { ClipLoader } from 'react-spinners';
import { EBusinessPersonStatus } from 'shared/types';
import MemberInfoContainer from '../MemberInfoContainer';
import MemberInfoEditForm from '../MemberInfoEditForm';
import MemberState from '../MemberState';

interface MemberProfileDrawerProps {
  drawer: { isOpen: boolean; id: string };
  closeDrawerHandler: () => void;
  revokeInvitationHandler: (id: string) => void;
  resendInvitationHandler: (id: string) => void;
}
interface IFormField {
  title: string;
  type: React.HTMLInputTypeAttribute;
  placeHolder: string;
  storeKey: keyof IBusinessPerson;
  required: boolean;
  pattern?: RegExp;
  options?: string[];
}

const infoList: (info: IBusinessPerson) => {
  icon: IconProps['name'];
  title: string;
  detail: string;
}[] = info =>
  info && [
    { icon: 'mail', title: 'Email Address', detail: info.Email || '' },
    { icon: 'phone', title: 'Phone Number', detail: info.MobileNo || '' },
    { icon: 'office', title: 'Title', detail: info.Title || '' },
    { icon: 'profile-nickname', title: 'Role', detail: info.RoleInBusiness || '' },
  ];

type TFormInputs = Partial<Record<IFormField['storeKey'], any>>;

const MemberProfileDrawer: React.FC<MemberProfileDrawerProps> = ({
  drawer,
  closeDrawerHandler,
}) => {
  const [step, setStep] = useState(0);
  const [info, setInfo] = useState<IBusinessPerson>();

  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const editForm = useAppSelector(selectEditForm);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<TFormInputs>();

  const { isLoading } = Teams.useGetMemberInfo(drawer.id, {
    onSuccess(data: IBusinessPerson) {
      setInfo(data);
      dispatch(updateEditForm({ ...data, password: '' }));
    },
  });

  const { mutate: updateMemberInfo } = Teams.useUpdateMemberInfo({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['teamsList'] });
      queryClient.invalidateQueries({ queryKey: ['team-member'] });
      SuccessSnackbar('Information updated successfully!');
      dispatch(resetEditForm());
    },
    onError: () => {
      ErrorSnackbar('Something went wrong!');
    },
    onSettled: () => {
      setTimeout(() => {
        setStep(0);
      }, 300);
    },
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    const mobileNoRegex = /^\+?\d*$/gm;
    if (name === 'MobileNo' && value !== '' && !mobileNoRegex.test(value)) return;
    if (name === 'OwnershipPercentage' && value !== '' && (isNaN(+value) || +value > 100)) return;

    setValue(name as any, value);
  };

  const handleFormSubmit: SubmitHandler<Partial<Record<IFormField['storeKey'], any>>> = (
    data: Partial<Record<IFormField['storeKey'], any>>,
  ) => {
    dispatch(updateEditForm({ ...editForm, ...data }));
    setStep(2);
  };

  const handleConfirmPassword = (password: string) => {
    setStep(3);
    updateMemberInfo({ ...editForm, password });
  };

  const render = () => {
    switch (step) {
      case 0:
        return <MemberInfoContainer infoList={infoList(info!)} isLoading={isLoading} />;

      case 1:
        return (
          <MemberInfoEditForm
            errors={errors}
            handleFormSubmit={handleFormSubmit}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
            register={register}
            setValue={setValue}
          />
        );

      case 2:
        return (
          <ConfirmPasswordStep
            message="Enter your passcode to confirm the information update"
            title="Confirm information update"
            actionCreator={updateEditForm}
            onNextStep={handleConfirmPassword}
          />
        );

      case 3:
        return (
          <div className="flex h-full w-full items-center justify-center">
            <ClipLoader size="70px" color="white" />
          </div>
        );

      default:
        return <MemberInfoContainer infoList={infoList(info!)} isLoading={isLoading} />;
    }
  };

  useEffect(() => {
    setStep(0);
  }, [drawer.isOpen]);

  return (
    <Drawer isOpen={drawer.isOpen} onDimmerClick={closeDrawerHandler}>
      <div className="dark mb-5 flex h-full flex-col text-white">
        {/* TOP  */}
        <div className="flex flex-col justify-between pt-10">
          <Icon onClick={closeDrawerHandler} name="cross" className="ml-auto mb-3 cursor-pointer" />
          <div className="flex flex-row items-center justify-between gap-2">
            <H2>Profile information</H2>

            <Button
              className="flex flex-row flex-nowrap gap-3 !bg-transparent !p-0 !text-white transition-colors hover:!text-primary-purple-hover"
              startIcon="edit-square"
              onClick={() => setStep(1)}>
              Edit profile information
            </Button>
          </div>
        </div>

        {/* HEADER */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3">
          <AvatarContainer
            diameter="6.25rem"
            placeholderClassName="!bg-primary-purple [&>span]:!text-4xl"
            name={`${info?.FirstName} ${info?.LastName}`}
            id={info?.UserAccountGuid || 'profile-img'}
            size="large"
            imgURL={info?.PhotoThumbnailUrl || info?.PhotoUrl || ''}
          />

          {isLoading ? (
            <>
              <div className="mt-4 flex w-full flex-row gap-3 divide-x-2">
                <div className="flex w-[48%] flex-row">
                  <Skeleton
                    className="ml-auto"
                    shape={SkeletonType.BOX}
                    width={100}
                    height={25}
                    dark
                  />
                </div>
                <div className="flex w-[48%] flex-row">
                  <Skeleton className="pl-3" shape={SkeletonType.BOX} width={90} height={25} dark />
                </div>
              </div>
              <Skeleton shape={SkeletonType.BOX} width={60} height={25} dark />
            </>
          ) : (
            <>
              <div className="mt-4 flex w-full flex-row gap-3 divide-x-2">
                <div className="flex w-[48%] flex-row">
                  <H3 className="ml-auto">{`${info?.FirstName} ${info?.LastName}`}</H3>
                </div>
                <div className="flex w-[48%] flex-row">
                  <H3 className="pl-3">{info?.Title}</H3>
                </div>
              </div>
              <MemberState status={info?.BusinessPersonStatus || EBusinessPersonStatus.UNKNOWN} />
            </>
          )}
        </div>
        <div className="mx-auto mt-6 w-fit border-b-4 border-b-primary-purple pb-3">
          <H2>Personal Information</H2>
        </div>

        {/* INFO */}
        {render()}
      </div>
    </Drawer>
  );
};

export default MemberProfileDrawer;
