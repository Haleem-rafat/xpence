import { Button } from 'components/button';
import { Icon } from 'components/icon';
import { RadioButton } from 'components/radioButton';
import { H2, P } from 'components/typography';
import { useAppDispatch, useAppSelector } from 'hooks';
import { selectCreateCardForm, updateCreateCardForm } from 'modules/cards/_store/cardsSlice';
import { Info } from 'modules/moreInfo/_api';
import { ICompanyInformationAPI } from 'modules/moreInfo/_api/moreInfo.types';
import { Teams } from 'modules/teams/_api';
import { IBusinessPerson } from 'modules/teams/_api/teams.types';
import React, { useState } from 'react';

interface NewCardAddressProps {
  onNextStep: () => void;
}

const DetailInfo = ({ title, value }: { title: string; value: string }) => {
  return (
    <div className="mb-5 flex items-center justify-between border-b border-gray-400 pb-2">
      <P>{title}</P>
      <P className="text-right">{value}</P>
    </div>
  );
};

const initialListState = [
  {
    title: 'Address Line 1',
    value: 'Loading ...',
  },
  {
    title: 'Address Line 2',
    value: 'Loading ...',
  },
  {
    title: 'City',
    value: 'Loading ...',
  },
  {
    title: 'Country',
    value: 'Loading ...',
  },
  {
    title: 'Mobile Number',
    value: 'Loading ...',
  },
];

const renderDetailsList = (
  infoList: {
    title: string;
    value: string;
  }[],
) => {
  return infoList.map(({ title, value }) => (
    <DetailInfo key={value + title} title={title} value={value} />
  ));
};

export const CardAddressStep: React.FC<NewCardAddressProps> = ({ onNextStep }) => {
  const dispatch = useAppDispatch();
  const createCardForm = useAppSelector(selectCreateCardForm);
  const [memberInfo, setMemberInfo] = useState(initialListState);
  const [companyInfo, setCompanyInfo] = useState(initialListState);
  Teams.useGetMemberInfoByUserId(createCardForm.userId ?? '', {
    onSuccess(data: IBusinessPerson) {
      const infoList = [
        { title: 'Address Line 1', value: data.AddressLine1 || 'No address provided' },
        { title: 'Address Line 2', value: data.AddressLine2 || 'No address provided' },
        { title: 'City', value: data.City || 'City not specified' },
        { title: 'Country', value: data.CountryCode || 'Country not specified' },
        { title: 'Mobile Number', value: data.MobileNo || 'No mobile number provided' },
      ];
      setMemberInfo(infoList);
    },
    enabled: !!createCardForm.userId,
  });

  Info.useGetCompanyInformation({
    onSuccess(data: ICompanyInformationAPI) {
      const infoList = [
        { title: 'Address Line 1', value: data.addressLine1 || 'No address provided' },
        { title: 'Address Line 2', value: data.addressLine2 || 'No address provided' },
        { title: 'Address Line 3', value: data.addressLine3 || 'No address provided' },
        { title: 'City', value: data.addressCity || 'City not specified' },
        { title: 'Country', value: data.businessInCountryCode || 'Country not specified' },
        { title: 'Mobile Number', value: data.phone || 'No mobile number provided' },
      ];
      setCompanyInfo(infoList);
    },
    enabled: !!createCardForm.userId,
  });

  const addressesOptions = [
    {
      id: '1',
      title: (
        <span className="ml-2 flex items-center gap-2 text-white transition-colors hover:text-primary-purple">
          <Icon name="home" className="text-[inherit]" />
          Residential Address
        </span>
      ),
      component: <div className="mt-4 w-full">{renderDetailsList(memberInfo)}</div>,
    },
    {
      id: '2',
      title: (
        <span className="ml-2 flex items-center gap-2 text-white transition-colors hover:text-primary-purple">
          <Icon name="home" className="text-[inherit]" />
          Office Address
        </span>
      ),
      component: <div className="mt-4 w-full">{renderDetailsList(companyInfo)}</div>,
    },
  ];

  return (
    <div className="mt-8">
      <H2>Select an address</H2>
      <P className="pt-3">
        Select the address - and we&apos;ll deliver your new Xpence Physical card right there!
      </P>

      <div className="mt-10 mb-5">
        <RadioButton
          defaultValue="1"
          options={addressesOptions}
          onValueChange={addressId => {
            dispatch(updateCreateCardForm({ address: addressId }));
          }}
        />
      </div>

      <Button size="large" variant="primary" fullWidth onClick={onNextStep}>
        Confirm
      </Button>
    </div>
  );
};
