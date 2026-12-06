import { useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { ClipLoader } from 'react-spinners';
import { useAppSelector, useAppDispatch } from 'hooks';
import { H2, Icon, P } from 'components';
import { Expenses } from 'modules/expences/_api';
import {
  selectTransactionOpenedInfo,
  updateTransactionAttachment,
} from 'modules/expences/_store/expencesSlice';

interface AttachReceiptProps {
  onCloseDrawer: () => void;
}
const AttachReceipt: React.FC<AttachReceiptProps> = ({ onCloseDrawer }) => {
  const dispatch = useAppDispatch();

  const { getRootProps, getInputProps, isDragAccept, isDragReject, acceptedFiles } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.png', '.gif', '.jpg'],
      'application/pdf': ['.pdf'],
    },
  });

  const tranInfo = useAppSelector(selectTransactionOpenedInfo);

  const { mutate: uploadFile, isLoading: isUploadingFile } = Expenses.usePostUploadFile({
    onSuccess() {
      onCloseDrawer();
      dispatch(
        updateTransactionAttachment({ hasAttachment: true, transactionId: tranInfo.transactionId }),
      );
    },
  });

  useEffect(() => {
    acceptedFiles[0] && uploadFile({ file: acceptedFiles[0], tranInfo: tranInfo });
  }, [acceptedFiles, tranInfo, uploadFile]);
  return (
    <>
      <H2>Attach receipt</H2>
      <div
        {...getRootProps({
          className: `w-[290px] h-[360px] mx-auto rounded-lg mt-8 p-6 border-dashed border-[1px] 
          border-slate-50 flex flex-col items-center justify-center 
          hover:bg-primary-purple-hover hover:border-primary-purple 
          ${isDragAccept && 'bg-primary-purple-hover'}
          ${isDragReject && 'bg-red/50'}`,
        })}>
        <input {...getInputProps()} />
        {isDragReject ? (
          <Icon name="cross" className="text-white" />
        ) : isUploadingFile ? (
          <ClipLoader color="white" />
        ) : (
          <Icon name="download" className="text-white" />
        )}

        {isDragReject ? (
          <P className="font-medium">Can&apos;t use this file</P>
        ) : (
          <P className="font-medium">You can drag and drop</P>
        )}
        <P className="font-bold underline" large bold>
          click to upload files
        </P>
      </div>
    </>
  );
};

export default AttachReceipt;
