import { UseMutationResult } from '@tanstack/react-query';
import { TAttachmentFile } from 'modules/expences/_api/expences.types';
import { Icon, P, AddThumbnail, Thumbnail } from 'components';

interface ReceiptsProps {
  readOnly?: boolean;
  attachmentFiles: TAttachmentFile[];
  onDeleteAttachment?: UseMutationResult<unknown, unknown, string, unknown> | undefined;
  onShowAttachment?: UseMutationResult<unknown, unknown, string, unknown> | undefined;
  onAddClicked?: () => void;
}

export const Receipts: React.FC<ReceiptsProps> = ({
  readOnly = false,
  onDeleteAttachment,
  onShowAttachment,
  onAddClicked = () => undefined,
  attachmentFiles,
}) => {
  return (
    <div className="flex w-full flex-col">
      <div className="mb-4 flex gap-1">
        <Icon name="attach" className="text-white" />
        <P className="text-white">Receipts</P>
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-2">
        {!readOnly && <AddThumbnail size="small" onClick={onAddClicked} />}
        {attachmentFiles.map(attachmentFile => (
          <Thumbnail
            key={attachmentFile.fileId}
            size="small"
            readOnly={readOnly}
            file={attachmentFile.file}
            fileId={attachmentFile.fileId}
            mimeType={attachmentFile.mimeType}
            thumbnail={attachmentFile.thumbnail}
            onDeleteAttachment={onDeleteAttachment}
            onShowAttachment={onShowAttachment}
          />
        ))}
      </div>
    </div>
  );
};
