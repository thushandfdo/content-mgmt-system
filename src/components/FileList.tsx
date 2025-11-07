import { useAppDispatch, useAppSelector } from '../store/hooks';
import { deleteFile, clearAllFiles, selectAllFiles } from '../store/slices/contentSlice';

const FileList = () => {
  const dispatch = useAppDispatch();
  const files = useAppSelector(selectAllFiles);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this file?')) {
      dispatch(deleteFile(id));
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete all files?')) {
      dispatch(clearAllFiles());
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const handleDownload = (file: any) => {
    const link = document.createElement('a');
    link.href = file.base64Data;
    link.download = file.name;
    link.click();
  };

  if (files.length === 0) {
    return <div className="text-center p-8 text-gray-500">No files uploaded yet</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Uploaded Files ({files.length})</h2>
        <button
          onClick={handleClearAll}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-3">
        {files.map((file) => (
          <div
            key={file.id}
            className="border rounded-lg p-4 hover:shadow-md transition flex items-center justify-between"
          >
            <div className="flex-1">
              <h3 className="font-semibold text-gray-800">{file.name}</h3>
              <div className="text-sm text-gray-500 mt-1">
                <span>{formatFileSize(file.size)}</span>
                <span className="mx-2">•</span>
                <span>{file.type || 'Unknown type'}</span>
                <span className="mx-2">•</span>
                <span>{new Date(file.uploadedAt).toLocaleString()}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleDownload(file)}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
              >
                Download
              </button>
              <button
                onClick={() => handleDelete(file.id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FileList;
