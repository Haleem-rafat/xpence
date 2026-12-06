import classNames from 'classnames';
import { Button, Dropdown, Input } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import { useEffect } from 'react';
import type {
  SubmitHandler,
  UseFormHandleSubmit,
  UseFormRegister,
  FieldErrors,
  UseFormSetValue,
} from 'react-hook-form';
import { ERole } from 'shared/types';
import type { IBusinessPerson } from '../_api/teams.types';
import { selectEditForm, updateEditForm } from '../_store/teamsSlice';

interface IFormField {
  title: string;
  type: React.HTMLInputTypeAttribute;
  placeHolder: string;
  storeKey: keyof IBusinessPerson;
  required: boolean;
  pattern?: RegExp;
  options?: string[];
}

const formFields: (role: ERole) => IFormField[] = role => [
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
    storeKey: 'MobileNo',
    type: 'tel',
    title: 'Mobile Number',
    placeHolder: 'Enter Mobile Number',
    pattern: /^\+?\d*$/gm,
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
    storeKey: 'RoleInBusiness',
    type: 'select',
    title: 'Role',
    placeHolder: 'Choose Role',
    required: true,
    options: ['', ERole.EMPLOYEE, ERole.CO_FOUNDER],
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
interface MemberInfoEditFormProps {
  handleSubmit: UseFormHandleSubmit<Partial<Record<keyof IBusinessPerson, any>>>;
  handleFormSubmit: SubmitHandler<Partial<Record<keyof IBusinessPerson, any>>>;
  register: UseFormRegister<Partial<Record<keyof IBusinessPerson, any>>>;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  errors: FieldErrors<Partial<Record<keyof IBusinessPerson, any>>>;
  setValue: UseFormSetValue<Partial<Record<keyof IBusinessPerson, any>>>;
}

const MemberInfoEditForm = ({
  handleSubmit,
  handleFormSubmit,
  register,
  handleInputChange,
  errors,
  setValue,
}: MemberInfoEditFormProps) => {
  const dispatch = useAppDispatch();
  const editForm = useAppSelector(selectEditForm);
  const isCofounder = editForm.RoleInBusiness === ERole.CO_FOUNDER;

  useEffect(() => {
    formFields(editForm.RoleInBusiness).forEach(({ storeKey }) => {
      if (storeKey in editForm) {
        setValue(storeKey, editForm[storeKey]);
      }
    });
  }, [editForm]);

  return (
    <form
      className="dark mt-8 flex h-full flex-col gap-4"
      onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="mt-8 mb-auto flex flex-col gap-4">
        {formFields &&
          formFields(editForm.RoleInBusiness).map(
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
                    className={classNames(
                      'h-[58px] w-full rounded-lg  from-gradient-purple to-gradient-mint p-[1px]',
                      { 'bg-red': !!errors[storeKey], 'bg-gradient-to-r': !errors[storeKey] },
                    )}>
                    <select
                      {...registerCb}
                      defaultValue={editForm.RoleInBusiness}
                      id={`${storeKey}-select`}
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
                      )}>
                      <Dropdown
                        title={title}
                        placeholder={placeHolder}
                        items={options!}
                        defaultSelected={editForm.RoleInBusiness}
                        onSelect={e => {
                          setValue(storeKey, e.target.getAttribute('value'));
                          dispatch(updateEditForm({ [storeKey]: e.target.getAttribute('value') }));
                        }}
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
                  defaultValue={editForm[storeKey] as any}
                  placeHolder={placeHolder}
                  invalid={!!errors[storeKey]}
                  {...registerCb}
                />
              );
            },
          )}
      </div>

      <Button type="submit" className="mt-4 mb-8">
        Submit
      </Button>
    </form>
  );
};

export default MemberInfoEditForm;
