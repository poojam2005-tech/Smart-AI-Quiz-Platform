import React from 'react';
import { Upload } from 'lucide-react';

export const UploadBox = ({ onFileSelect, isLoading }) => {
  const [isDragActive, setIsDragActive] = React.useState(false);
  const [error, setError] = React.useState('');

  const validateFile = (file) => {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (!allowedTypes.includes(file.type)) {
      setError('Invalid file type. Please upload PDF, DOC, DOCX, or TXT');
      return false;
    }
    if (file.size > maxSize) {
      setError('File is too large. Maximum size is 10MB');
      return false;
    }
    setError('');
    return true;
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file && validateFile(file)) onFileSelect(file);
  };

  return (
    <div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition ${
        isDragActive ? 'border-blue-600 bg-blue-50' : 'border-gray-300 hover:border-blue-500'
      } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <Upload className="mx-auto mb-4 text-blue-600" size={48} />
      <h3 className="text-xl font-bold mb-2">Upload Document</h3>
      <p className="text-gray-600 mb-4">
        Drag and drop your PDF, DOC, DOCX, or TXT file here
      </p>
      {error && <p className="text-red-600 mb-4 font-semibold">{error}</p>}
      <label>
        <input
          type="file"
          accept=".pdf,.doc,.docx,.txt"
          onChange={(e) => {
            if (e.target.files) {
              const file = e.target.files[0];
              if (validateFile(file)) onFileSelect(file);
            }
          }}
          disabled={isLoading}
          className="hidden"
        />
        <span className="btn-primary cursor-pointer inline-block">
          {isLoading ? 'Processing...' : 'Choose File'}
        </span>
      </label>
      <p className="text-sm text-gray-500 mt-4">Max file size: 10MB</p>
    </div>
  );
};
