import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppSelector } from '../../store/hooks';
import { selectIsAuthenticated } from '../../store/slices/authSlice';
import LoginForm from '../../components/LoginForm';

const Login = () => {
    const navigate = useNavigate();
    const isAuthenticated = useAppSelector(selectIsAuthenticated);

      useEffect(() => {
        if (isAuthenticated) {
          navigate('/dashboard');
        }
      }, [isAuthenticated, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 flex flex-col justify-center items-center">
                <div>
                    <h1 className="text-3xl font-bold mb-4 text-gray-800">File Management System</h1>
                    <hr />
                    <h2 className="mt-6 text-center text-2xl font-extrabold text-gray-900">
                        Welcome Back
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        New to the platform?{' '}
                        <Link to="/signup" className="font-medium text-blue-600 hover:text-blue-500">
                            Create an account
                        </Link>
                    </p>
                </div>
                <LoginForm />
            </div>
        </div>
    );
};

export default Login;