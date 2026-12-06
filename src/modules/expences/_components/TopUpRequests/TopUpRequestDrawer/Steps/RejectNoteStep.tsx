import { Button, H2, Icon, P, TextArea } from 'components';
import { ClipLoader } from 'react-spinners';

interface IRejectNoteStep {
  note: string;
  loading: boolean;
  onSetNote: (note: string) => void;
  onReject: () => void;
}

const RejectNoteStep: React.FC<IRejectNoteStep> = ({ note, loading, onSetNote, onReject }) => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <P semibold className="text-[1.5rem]">
          Reject request
        </P>
        <P>Are you sure that you want to reject this Top-up request?</P>
      </div>

      <div className="flex w-full flex-col justify-center gap-8">
        <div className="flex flex-col">
          <div className="mb-4 flex justify-between">
            <div className="flex gap-2">
              <Icon name="add-note" className="text-white" />
              <P semibold>Reject reason</P>
            </div>
            <P>{note.length}/140</P>
          </div>
          <TextArea
            haveGradient
            autoFocus
            title="Reject reason"
            placeHolder="Please enter the rejection reason for this request"
            width="100%"
            value={note}
            onValueChange={value => {
              if (value.length <= 140) onSetNote(value);
            }}
          />
        </div>

        <Button fullWidth size="large" variant="primary" disabled={loading} onClick={onReject}>
          {loading ? <ClipLoader color="white" /> : 'Reject'}
        </Button>
      </div>
    </div>
  );
};

export default RejectNoteStep;
