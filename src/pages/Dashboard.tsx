import FileUpload from '../components/FileUpload';
import FileList from '../components/FileList';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 max-w-10/12 mx-auto">
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">File Management System</h1>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <FileUpload />
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <FileList />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
