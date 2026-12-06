import { useState } from 'react';
import { Button, H3, Icon, P, TextArea } from 'components';
import { useAppDispatch, useAppSelector } from 'hooks';
import { Expenses } from 'modules/expences/_api/index';
import {
  selectTransactionOpenedInfo,
  updateTransactionNote,
  updateTransactionTag,
} from 'modules/expences/_store/expencesSlice';

interface AttachNoteProps {
  onCloseDrawer: () => void;
}

const AttachNote: React.FC<AttachNoteProps> = ({ onCloseDrawer }) => {
  const dispatch = useAppDispatch();
  const tranInfo = useAppSelector(selectTransactionOpenedInfo);

  const [note, setNote] = useState<string>(tranInfo.note ? tranInfo.note : '');

  // Update the note, and on success close the drawer and update the transaction in the list
  const { mutate: updateNote, isLoading: isUpatingNote } = Expenses.usePostUpdateNote(
    { ...tranInfo, note: note },
    {
      onSuccess() {
        dispatch(
          updateTransactionNote({
            note: note,
            hasNotes: true,
            transactionId: tranInfo.transactionId,
          }),
        );
        onCloseDrawer();
      },
    },
  );

  return (
    <div>
      <div>
        <H3>Edit note</H3>
      </div>

      <div className="mt-8 mb-4 flex items-center justify-between">
        <div className="flex">
          <Icon name="add-note" className="text-white" />
          <P className="text-semibold ml-3">Note</P>
        </div>

        <P small className={`${note.length === 140 ? 'text-red-600' : ''}`}>
          {note.length}/140
        </P>
      </div>

      <TextArea
        haveGradient
        title="Note"
        width="100%"
        placeHolder="Please enter a note..."
        value={note}
        onValueChange={value => setNote(value.trimStart())}
      />

      <Button
        variant="secondary"
        className="mt-6"
        fullWidth
        onClick={() => {
          updateNote();
        }}
        disabled={note.length < 5 || isUpatingNote}>
        Save note
      </Button>
    </div>
  );
};

const AttachTag: React.FC<AttachNoteProps> = ({ onCloseDrawer }) => {
  const dispatch = useAppDispatch();
  const tranInfo = useAppSelector(selectTransactionOpenedInfo);

  const [tag, setTag] = useState<string>(tranInfo.tag ? tranInfo.tag : '');

  // Update the note, and on success close the drawer and update the transaction in the list
  const { mutate: updateTag, isLoading: isUpatingTag } = Expenses.usePostUpdateTag(
    { ...tranInfo, tag: tag },
    {
      onSuccess() {
        dispatch(
          updateTransactionTag({ tag: tag, hasTag: true, transactionId: tranInfo.transactionId }),
        );
        onCloseDrawer();
      },
    },
  );

  return (
    <div>
      <div>
        <H3>Edit tag</H3>
      </div>

      <div className="mt-8 mb-4 flex items-center justify-between">
        <div className="flex">
          <Icon name="add-note" className="text-white" />
          <P className="text-semibold ml-3">Tag</P>
        </div>

        <P small className={`${tag.length === 30 ? 'text-red-600' : ''}`}>
          {tag.length}/30
        </P>
      </div>

      <TextArea
        haveGradient
        title="Tag"
        width="100%"
        value={tag}
        maxNumberOfCharacters={30}
        placeHolder="Please enter a tag..."
        onValueChange={value => setTag(value.trimStart())}
      />

      <Button
        variant="secondary"
        className="mt-6"
        fullWidth
        onClick={() => {
          updateTag();
        }}
        disabled={tag.length < 3 || isUpatingTag}>
        Save tag
      </Button>
    </div>
  );
};
interface AttachAttributeProps extends AttachNoteProps {
  variant: 'Note' | 'Tag';
}
const AttachAttribute: React.FC<AttachAttributeProps> = ({ variant, onCloseDrawer }) => {
  switch (variant) {
    case 'Note':
      return <AttachNote onCloseDrawer={onCloseDrawer} />;
    case 'Tag':
      return <AttachTag onCloseDrawer={onCloseDrawer} />;
  }
};

export default AttachAttribute;
