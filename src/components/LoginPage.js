import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';

const LoginPage = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  // Define the validation schema
  const validationSchema = Yup.object({
    email: Yup.string().email('Invalid email address').required('Required'),
    password: Yup.string().required('Required'),
  });

  // Handle form submission (always logs in the user)
  const handleLogin = (values) => {
    console.log('Form Values:', values); // Log form values for debugging

    // Directly set the user as logged in and navigate to home
    setIsLoggedIn(true);
    navigate('/');
  };

  // Handle login without credentials
  const handleContinueWithoutLogin = () => {
    setIsLoggedIn(true); // Allow access to main content without login
    navigate('/'); // Redirect to home page
  };

  return (
    <div className="relative flex flex-col items-center justify-center h-screen bg-[#EFE8C2] pt-24">
      {/* Corner Styling */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-24 h-24 bg-[#6F6A42]"></div>
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#6F6A42]"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#6F6A42]"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-[#6F6A42]"></div>
      </div>

      <h2 className="text-3xl font-bold mb-4 text-[#6F6A42] z-10">Login</h2>
      <p className="mb-8 text-lg text-[#6F6A42] z-10">Please enter your login and password</p>

      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={validationSchema}
        onSubmit={handleLogin}
      >
        {() => (
          <Form className="w-80 bg-white bg-opacity-60 border border-black p-6 rounded-lg shadow-md z-10">
            <div className="mb-4">
              <label htmlFor="email" className="block mb-1 text-[#6F6A42]">Username or Email</label>
              <Field
                type="email"
                id="email"
                name="email"
                className="w-full border p-2 rounded"
              />
              <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="block mb-1 text-[#6F6A42]">Password</label>
              <Field
                type="password"
                id="password"
                name="password"
                className="w-full border p-2 rounded"
              />
              <ErrorMessage name="password" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            <div className="flex justify-between items-center mb-4">
              <a href="#forgot-password" className="text-[#6F6A42] hover:underline">Forgot password?</a>
              <button type="submit" className="bg-[#6F6A42] text-white py-2 px-4 rounded">
                Login
              </button>
            </div>

            <div className="text-center mb-4">
              <button
                type="button"
                onClick={() => alert('Google Sign-In not implemented')}
                className="bg-gray-500 text-white py-2 px-4 rounded w-full"
              >
                Or, sign-in with Google
              </button>
            </div>

            <div className="text-center mt-4">
              <button
                type="button"
                onClick={handleContinueWithoutLogin}
                className="bg-gray-500 text-white py-2 px-4 rounded w-full mt-4"
              >
                Continue without Login
              </button>

              <p className="text-[#6F6A42] mt-4">Not a member yet?</p>
              <a href="/register" className="text-[#6F6A42] hover:underline">Register</a>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default LoginPage;
