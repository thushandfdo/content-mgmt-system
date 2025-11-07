import FileUpload from '../components/FileUpload';
import FileList from '../components/FileList';

const Dashboard = () => {
  return (
    <div className="flex bg-gray-200 p-3 min-h-screen">
      <div className="flex flex-col w-8/12 mx-auto p-6 bg-gray-50 rounded-lg">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">File Management System</h1>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <FileUpload maxFileSize={10} />
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <FileList />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
