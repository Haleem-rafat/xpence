import classNames from 'classnames';
import {
  Button,
  H2,
  H3,
  Icon,
  Illustration,
  SearchInput,
  Skeleton,
  SkeletonType,
  Stepper,
} from 'components';
import { LoadingMemberRow } from 'components/MemberRow/MemberRow';
import Fuse from 'fuse.js';
import { useAppDispatch } from 'hooks';
import { Members } from 'modules/cards/_api/cards';
import { TEmployee } from 'modules/cards/_api/cards/cards.types';
import { updateCreateCardForm } from 'modules/cards/_store/cardsSlice';
import { updateInviteForm } from 'modules/teams/_store/teamsSlice';
import { Fragment, useEffect, useState } from 'react';
import { ClipLoader } from 'react-spinners';
import { EBusinessPersonStatus } from 'shared/types';
import AddMemberRow from './AddMemberRow';

const alphaArray = Array.from({ length: 26 }, (_, i) => i + 65).map(item =>
  String.fromCharCode(item),
);

interface SelectMemberStepProps {
  onNextStep: () => void;
  onPreviousStep: () => void;
}

const SelectMemberStep: React.FC<SelectMemberStepProps> = ({ onNextStep, onPreviousStep }) => {
  const dispatch = useAppDispatch();

  const initialSelected = { id: '', title: '' };
  const [activeAlpha, setActiveAlpa] = useState('');
  const [activeStep, setActiveStep] = useState(0);
  const [selected, setSelected] = useState(initialSelected);
  const [search, setSearch] = useState('');
  const [searchList, setSearchList] = useState<TEmployee[]>([]);

  const {
    data: list,
    error,
    isLoading,
    isSuccess,
  } = Members.useListMembers({
    select: (data: TEmployee[]) =>
      data
        .filter(item => item.BusinessPersonStatus === EBusinessPersonStatus.ACTIVE)
        .sort((a, b) => a.FirstName.localeCompare(b.FirstName)),
  });

  const onPreviousStepForStepper = () => {
    if (activeStep === 0) onPreviousStep();

    setActiveStep(activeStep => activeStep - 1);
  };

  useEffect(() => {
    if (!search || !isSuccess) return;

    const options = {
      isCaseSensitive: false,
      shouldSort: true,
      minMatchCharLength: 1,
      threshold: 0.1,
      keys: [
        { name: 'FirstName', weight: 0.7 },
        { name: 'LastName', weight: 0.3 },
      ],
    };

    const fuse = new Fuse(list, options);
    const timer = setTimeout(async () => {
      const result = fuse.search(search).map(x => x.item) as TEmployee[];
      setSearchList(result);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    if (!isSuccess) return;

    const options = {
      includeScore: true,
      useExtendedSearch: true,
      keys: ['FirstName'],
    };

    const fuse = new Fuse(list, options);
    const result = fuse.search('^' + activeAlpha).map(x => x.item) as TEmployee[];
    setSearchList(result);
  }, [activeAlpha]);

  if (error)
    return (
      <div className="dark flex h-fit w-full flex-col items-center justify-center text-secondary-space-blue dark:text-white">
        <span className="mr-auto">
          <Icon
            name="arrow-left"
            onClick={onPreviousStepForStepper}
            className="my-8 cursor-pointer text-white"
          />
        </span>
        <Illustration name="Failure" />
        <H3>Something went wrong...</H3>
      </div>
    );

  if (isLoading) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center text-white">
        <span className="mr-auto">
          <Icon
            name="arrow-left"
            onClick={onPreviousStepForStepper}
            className="my-8 cursor-pointer"
          />
        </span>
        <div className="dark mr-auto mb-16 mt-8">
          <H2 className="mb-8">Choose an Employee</H2>

          <Skeleton dark shape={SkeletonType.BOX} width={500} height={50} />
        </div>
        <ul className="flex h-full max-h-screen w-full flex-col overflow-y-auto">
          <LoadingMemberRow />
          <LoadingMemberRow />
          <LoadingMemberRow />
          <LoadingMemberRow />
        </ul>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col text-white">
      <span>
        <Icon
          name="arrow-left"
          onClick={onPreviousStepForStepper}
          className="my-8 cursor-pointer"
        />
      </span>

      {/* out of stepper flow, simulate the progress */}
      <Stepper activeIndex={0} steps={['', '', '', '']} />
      <div className="my-4 mt-8 grid h-[82vh] grid-cols-[min-content_1fr] grid-rows-[min-content_1fr_min-content] gap-2 text-white">
        <div className="dark col-start-1 col-end-3 row-start-1 row-end-2">
          <div className="flex flex-row justify-between">
            <H2>Choose an Employee</H2>
            <Button
              variant="secondary"
              startIcon="plus-square"
              size="medium"
              className="!bg-transparent !p-0 !text-white hover:!text-primary-purple-hover"
              onClick={() => dispatch(updateInviteForm({ isDrawerOpen: true }))}>
              Add Employee
            </Button>
          </div>
          <SearchInput
            fullWidth
            onChange={e => setSearch(e.target.value)}
            autoComplete="off"
            className="mt-8 "
          />
        </div>

        <div className="col-start-1 col-end-2 row-start-2 row-end-3 flex w-0 flex-col items-center justify-start overflow-y-auto overflow-x-hidden p-4">
          {alphaArray.map((item, idx) => (
            <div
              key={idx}
              className={classNames(
                'flex aspect-square h-full cursor-pointer  items-center justify-center rounded-md p-1 text-center text-xs',
                'hover:bg-primary-purple-hover',
                { 'bg-primary-purple-hover': activeAlpha === item },
              )}
              onClick={() => {
                if (activeAlpha === item) setActiveAlpa('');
                else setActiveAlpa(item);
              }}>
              {item}
            </div>
          ))}
        </div>

        <div className="col-start-2 col-end-3 row-start-2 row-end-3 overflow-hidden p-4">
          <ul className="flex h-full max-h-screen flex-col overflow-y-auto">
            <span
              className={classNames('w-full', {
                hidden: isSuccess,
                'flex h-full items-center justify-center': isLoading,
              })}>
              <ClipLoader color="white" loading={!list.length} />
            </span>

            {(
              (search.length || activeAlpha.length
                ? searchList
                : list && isSuccess
                ? list
                : []) as TEmployee[]
            ).map((member, idx, arr) => {
              return (
                <Fragment key={member.UserAccountGuid}>
                  {(idx === 0 && (
                    <li className="mt-8 mb-3 active:bg-transparent">
                      {arr[idx].FirstName[0].toUpperCase()}
                    </li>
                  )) ||
                    (arr[idx].FirstName[0].toLowerCase() !==
                      arr[idx - 1].FirstName[0].toLowerCase() && (
                      <li className="mt-8 mb-3">{arr[idx].FirstName[0].toUpperCase()}</li>
                    ))}
                  <AddMemberRow member={member} selected={selected} setSelected={setSelected} />
                </Fragment>
              );
            })}
          </ul>
        </div>

        <div className="col-start-1 col-end-3 row-start-3 row-end-4">
          <Button
            fullWidth
            size="large"
            variant="primary"
            disabled={!selected.id}
            onClick={() => {
              dispatch(
                updateCreateCardForm({
                  userId: selected.id,
                  userName: selected.title,
                }),
              );
              onNextStep();
            }}>
            <>Issue card to {selected.title}</>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SelectMemberStep;
