import FileUpload from '../components/FileUpload';
import FileList from '../components/FileList';
import { useAppDispatch } from '../store/hooks';
import { logout } from '../store/slices/authSlice';
import Button from '../components/Button';

const Dashboard = () => {
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="flex bg-gray-200 p-3 min-h-screen">
      <div className="flex flex-col w-8/12 mx-auto p-6 bg-gray-50 rounded-lg">
        <div className="flex items-center mb-5 justify-between">
          <h1 className="text-3xl font-bold text-gray-800">File Management System</h1>
          <Button
            variant="secondary"
            label="Logout"
            onClick={handleLogout}
            className="px-6"
          />
        </div>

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
