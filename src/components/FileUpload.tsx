import React, { useRef } from 'react';

interface FileUploadProps {
  onUpload: (files: FileList | null) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, className }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onUpload(event.target.files);
  };

  return (
    <div className={className} aria-label="File Upload">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="bg-blue-500 text-white p-2 rounded"
      >
        Upload File
      </button>
    </div>
  );
};

export default FileUpload;