import classNames from 'classnames';
import { Button, Dropdown, H2, Icon, Input, P } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import { hasBusinessFeature } from 'modules/app/_store/appSlice';
import FeatureToggle from 'modules/teams/_components/FeatureToggle';
import { selectInviteForm, updateInviteForm } from 'modules/teams/_store/teamsSlice';
import { EGender, ITeamState } from 'modules/teams/_store/teamsSlice.types';
import { useEffect, useRef, useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { EFeature, ERole } from 'shared/types';

interface IFormField {
  title: string;
  type: React.HTMLInputTypeAttribute;
  placeHolder: string;
  storeKey: keyof Omit<ITeamState['inviteMemberForm'], 'step'>;
  required: boolean;
  pattern?: RegExp;
  options?: string[];
}

const formFields: (role: ERole) => IFormField[] = role => [
  {
    storeKey: 'Gender',
    type: 'select',
    title: 'Gender',
    placeHolder: 'Choose Gender',
    required: true,
    options: ['', EGender.MALE, EGender.FEMALE],
  },
  {
    storeKey: 'FirstName',
    type: 'text',
    title: 'First Name',
    placeHolder: 'Enter First name',
    required: true,
  },
  {
    storeKey: 'LastName',
    type: 'text',
    title: 'Last Name',
    placeHolder: 'Enter Last name',
    required: true,
  },
  {
    storeKey: 'Email',
    type: 'email',
    title: 'Email',
    placeHolder: 'Enter Email',
    required: true,
  },
  {
    storeKey: 'Title',
    type: 'text',
    title: 'Title',
    placeHolder: 'Enter Title',
    required: true,
  },
  {
    storeKey: 'MobileNo',
    type: 'tel',
    title: 'Mobile Number',
    placeHolder: 'Enter Mobile Number',
    pattern: /^\+?\d*$/gm,
    required: true,
  },
  {
    storeKey: 'OwnershipPercentage',
    type: 'number',
    title: 'Ownership Percentage',
    placeHolder: 'Ownership Percentage',

    required: role === ERole.CO_FOUNDER,
    min: 0,
    max: 100,
  },
];

type TFormInputs = Partial<Record<IFormField['storeKey'], any>>;

const AddEmployeeForm = ({ onClose }: { onClose: () => void }) => {
  const dispatch = useAppDispatch();
  const inviteForm = useAppSelector(selectInviteForm);
  const companyHasFeature = useAppSelector(hasBusinessFeature);
  const hasInvoicesPsp = companyHasFeature(EFeature.INVOICES_PSP);

  const isCofounder = inviteForm.RoleInBusiness === ERole.CO_FOUNDER;
  const invoicesFeatureKeys = hasInvoicesPsp
    ? [EFeature.INVOICES, EFeature.INVOICES_PSP]
    : EFeature.INVOICES;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<TFormInputs>();

  const [formError, setFormError] = useState<TFormInputs>({});

  const formRef = useRef<HTMLFormElement>(null); // add form reference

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
    dispatch(updateInviteForm({ step: 1, ...data }));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setFormError({});
    }, 1200);

    return () => clearTimeout(timer);
  }, [formError]);

  return (
    <form
      ref={formRef}
      className="dark mb-5 flex h-full flex-col text-white"
      onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="flex flex-col justify-between pt-10">
        <Icon onClick={onClose} name="arrow-left" className="mr-auto mb-3 cursor-pointer" />
      </div>
      <div className="flex flex-col gap-3">
        <H2 bold>Invite team member</H2>
        <P>You can invite team members if you don&apos;t find them in the list</P>
      </div>

      <div className="my-3 flex flex-row gap-3">
        <Button
          type="button"
          startIcon="teams"
          onClick={() => dispatch(updateInviteForm({ RoleInBusiness: ERole.EMPLOYEE }))}
          className={classNames({
            '!bg-primary-purple-hover !text-white': inviteForm.RoleInBusiness === ERole.EMPLOYEE,
            'animate-pulse !bg-primary-purple ring-2 ring-red-700 duration-75':
              !!formError['RoleInBusiness'],
          })}>
          Team member
        </Button>
        <Button
          type="button"
          startIcon="profile-nickname"
          onClick={() => dispatch(updateInviteForm({ RoleInBusiness: ERole.CO_FOUNDER }))}
          className={classNames({
            '!bg-primary-purple-hover !text-white': inviteForm.RoleInBusiness === ERole.CO_FOUNDER,
            'animate-pulse !bg-primary-purple ring-2 ring-red-700 duration-75':
              !!formError['RoleInBusiness'],
          })}>
          Partners/Co-Founder
        </Button>
      </div>

      <div className="mt-8 mb-auto flex flex-col gap-4">
        {formFields &&
          formFields(inviteForm.RoleInBusiness).map(
            ({ title, placeHolder, storeKey, required, pattern, type, options, ...rest }) => {
              const registerCb = register(storeKey, {
                required,
                pattern,
                onChange: handleInputChange,
                ...rest,
              });

              if (storeKey === 'OwnershipPercentage' && !isCofounder) {
                return <></>;
              }
              if (type === 'select') {
                return (
                  <div
                    key={storeKey}
                    className="h-[58px] w-full rounded-lg bg-gradient-to-r from-gradient-purple to-gradient-mint p-[1px]">
                    <select
                      {...registerCb}
                      defaultValue={inviteForm.Gender}
                      id={`${storeKey}-select-add`}
                      hidden>
                      {options?.map(item => (
                        <option value={item} key={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <div
                      className={classNames(
                        'dark-input peer block h-14 w-full [&>*]:!w-full',
                        'select-none appearance-none rounded-lg border-0',
                        'bg-secondary-space-blue p-0  text-soft-white focus:border-secondary-blue',
                        'focus:outline-none focus:ring-0 disabled:border-none disabled:bg-gray-dark',
                        '[&>*]:z-20',
                        '[&_div]:!border-none [&_li:hover]:bg-primary-purple-hover [&_li:hover]:text-soft-white [&_li]:bg-primary-purple [&_li]:text-black',
                        {
                          'animate-pulse !bg-primary-purple ring-2 ring-red-700 duration-75':
                            !!formError['Gender'],
                        },
                      )}>
                      <Dropdown
                        title={title}
                        placeholder={placeHolder}
                        items={options!}
                        defaultSelected={inviteForm.Gender}
                        onSelect={e => setValue(storeKey, e.target.getAttribute('value'))}
                      />
                    </div>
                  </div>
                );
              }

              return (
                <Input
                  type={type}
                  width="w-full"
                  key={storeKey}
                  title={title}
                  placeHolder={placeHolder}
                  invalid={!!errors[storeKey]}
                  {...registerCb}
                />
              );
            },
          )}
      </div>
      <div className="flex flex-col">
        <div className="mt-8 flex flex-col gap-4">
          <FeatureToggle
            title="Cards"
            storeKey={EFeature.ONBOARDINGCARDS}
            description="Enabling this means that you can issue physical and virtual cards to this employee."
          />
          <FeatureToggle
            title="Invoices"
            storeKey={invoicesFeatureKeys}
            description="Enabling invoices."
          />
        </div>
      </div>

      <Button className="mt-8" disabled={!inviteForm.Features.length} type="submit">
        Submit
      </Button>
    </form>
  );
};

export default AddEmployeeForm;
