import { Icon, P } from 'components';
import * as Separator from '@radix-ui/react-separator';
import * as Tooltip from '@radix-ui/react-tooltip';

interface RenderJustificationProps {
  hasAttachments: boolean;
  hasNotes: boolean;
  note: string;
  onAddNoteClicked: React.MouseEventHandler<HTMLButtonElement>;
  onAddAttachmentClicked: React.MouseEventHandler<HTMLButtonElement>;
}

const AddNoteOrAttachmentButton = ({
  onAddClick,
}: {
  onAddClick: React.MouseEventHandler<HTMLButtonElement>;
}) => {
  return (
    <button className="flex items-center justify-center gap-2" onClick={onAddClick}>
      <Icon name="plus-square" className="text-black" size="medium" />
    </button>
  );
};

const EditNoteButton = ({
  onEditNoteClicked,
}: {
  onEditNoteClicked: React.MouseEventHandler<HTMLButtonElement | HTMLDivElement>;
}) => {
  return (
    <div
      className="flex w-fit items-center gap-1 self-end font-bold hover:cursor-pointer"
      onClick={onEditNoteClicked}>
      <P className="text-sm !font-bold text-black" bold>
        Edit Note
      </P>
      <Icon name="arrow-right" className="text-black" size="small" />
    </div>
  );
};

export const TransactionJustification: React.FC<RenderJustificationProps> = ({
  hasAttachments,
  hasNotes,
  note,
  onAddNoteClicked,
  onAddAttachmentClicked,
}) => {
  if (!hasAttachments && !hasNotes)
    return (
      <div className="flex items-center justify-center gap-2">
        <Icon name="warning" className="[&_path]:fill-yellow [&_path]:stroke-white" size="medium" />
      </div>
    );
  return (
    <Tooltip.Provider delayDuration={0}>
      <Tooltip.Root>
        <div className="flex items-center justify-center gap-2">
          {hasAttachments ? (
            <Icon
              name="attach"
              size="medium"
              className="text-secondary-space-blue dark:text-white"
            />
          ) : (
            <AddNoteOrAttachmentButton onAddClick={onAddAttachmentClicked} />
          )}

          <Separator.Root orientation="vertical" className="h-5 w-[1px] bg-gray-200" />

          {hasNotes ? (
            <div className="h-6 w-6">
              <Tooltip.Trigger>
                <Icon
                  name="edit-square"
                  size="medium"
                  className="text-secondary-space-blue dark:text-white"
                />
              </Tooltip.Trigger>

              <Tooltip.Portal>
                <Tooltip.Content className="TooltipContent relative" sideOffset={5}>
                  <div className="relative mb-2 flex w-[400px] flex-col rounded-lg bg-white p-6 drop-shadow-lg">
                    <div className="ml-1 mb-4 flex items-center">
                      <Icon name="add-note" className="font-bold text-black" />
                      <P bold className="ml-2 text-black">
                        Note
                      </P>
                    </div>
                    <P className="ml-1 overflow-auto text-base">{note}</P>
                    <EditNoteButton onEditNoteClicked={onAddNoteClicked} />
                  </div>
                  <Icon
                    name="tooltip-arrow"
                    size="large"
                    className="absolute -bottom-6 left-[183px] -rotate-90 text-white"
                  />
                </Tooltip.Content>
              </Tooltip.Portal>
            </div>
          ) : (
            <AddNoteOrAttachmentButton onAddClick={onAddNoteClicked} />
          )}
        </div>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
};
