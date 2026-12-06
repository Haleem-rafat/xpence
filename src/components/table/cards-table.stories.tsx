import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import { Icon } from 'components/icon';
import { P } from 'components/typography';
import { User } from 'components/user';

import { Table, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow } from './table';
import { AllCardsData } from './table-data';

export default {
  title: 'Design System/Table/CardsTable',
  component: Table,
} as ComponentMeta<typeof Table>;

const Template: ComponentStory<typeof Table> = () => {
  const [isOpen, setIsOpen] = React.useState<number>();

  return (
    <Table>
      <TableHeader>
        <TableRow header={true}>
          <TableHeaderCell>Holder</TableHeaderCell>
          <TableHeaderCell>Card number</TableHeaderCell>
          <TableHeaderCell>Card Status</TableHeaderCell>
          <TableHeaderCell>Card expiry date</TableHeaderCell>
          <TableHeaderCell>Available balance</TableHeaderCell>
          <TableHeaderCell align="right">Number of cards</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {AllCardsData?.map((d, index) => (
          <>
            <TableRow seperator={isOpen !== index}>
              <TableCell>
                <User name={d?.name} src={d?.image} team={d?.team} avatarSize="xsmall" />
              </TableCell>
              <TableCell></TableCell>
              <TableCell></TableCell>
              <TableCell></TableCell>
              <TableCell></TableCell>
              <TableCell align="right">
                <div
                  className="float-right flex h-10 w-11 cursor-pointer items-center
                justify-center rounded-lg bg-gray-light text-secondary-space-blue hover:text-primary-purple"
                  onClick={() => {
                    Number(d?.count) > 0 && (isOpen === index ? setIsOpen(-1) : setIsOpen(index));
                  }}>
                  {d?.count}
                  <Icon
                    name="arrow-left"
                    size="small"
                    className={`${isOpen === index ? 'rotate-90' : '-rotate-90'} ${
                      Number(d?.count) === 0 && 'text-gray'
                    } `}
                  />
                </div>
              </TableCell>
            </TableRow>
            {isOpen === index &&
              d?.cards?.map((d, index) => (
                <TableRow className="">
                  <TableCell className="ml-20 flex items-center">
                    <Icon
                      name="xpence-card"
                      className={`mr-6 ${
                        d?.status === 'Active' && d?.name === 'Virtual'
                          ? 'text-primary-aqua-green'
                          : 'text-primary-purple'
                      }
              ${d?.status === 'Deactivated' && 'text-gray-dark'} `}
                    />
                    {d?.name}
                  </TableCell>
                  <TableCell>{d?.number}</TableCell>
                  <TableCell>{d?.status}</TableCell>
                  <TableCell>{d?.date}</TableCell>
                  <TableCell>
                    <P className="flex items-center font-semibold">
                      {d?.price}{' '}
                      {d?.price && (
                        <P xsmall className="font-semibold">
                          00AED
                        </P>
                      )}
                    </P>
                  </TableCell>
                </TableRow>
              ))}
          </>
        ))}
      </TableBody>
    </Table>
  );
};

export const CardsTableView = Template.bind({});
CardsTableView.args = {};
