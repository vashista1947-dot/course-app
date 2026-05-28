import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:3000'; 

// 1. HOME PAGE (ALL COURSES)
const Home = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get(`${API_URL}/user/courses`)
      .then(res => setCourses(res.data.courses))
      .catch(err => console.error(err));
  }, []);

  const buyCourse = async (courseId) => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Please login first to buy courses!');
    try {
      const res = await axios.post(`${API_URL}/user/purchase/${courseId}`, {}, { headers: { token } });
      alert(res.data.message);
    } catch (err) {
      alert(err.response?.data?.message || 'Purchase failed');
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8 text-center tracking-tight">Explore Our Crazy Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {courses.map(course => (
          <div key={course._id} className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition duration-300 border border-gray-100">
            <img src={course.imageUrl || "https://images.unsplash.com/photo-1633356122544-f134324a6cee"} alt={course.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-black text-indigo-600">₹{course.price}</span>
                <button onClick={() => buyCourse(course._id)} className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-xl shadow-md hover:from-indigo-700 hover:to-purple-700 transition">Buy Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 2. SIGNUP PAGE
const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/user/signup`, { email, password });
      alert('Signup Successful! Please Login.');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="flex max-w-sm mx-auto mt-16 bg-white rounded-2xl shadow-xl overflow-hidden p-8 border border-gray-100 flex-col">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Create Student Account</h2>
      <form onSubmit={handleSignup} className="space-y-4">
        <input type="email" placeholder="Email" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition">Sign Up</button>
      </form>
    </div>
  );
};

// 3. LOGIN PAGE
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/user/login`, { email, password });
      localStorage.setItem('token', res.data.token);
      alert('Logged in successfully!');
      navigate('/');
      window.location.reload();
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex max-w-sm mx-auto mt-16 bg-white rounded-2xl shadow-xl overflow-hidden p-8 border border-gray-100 flex-col">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Student Login</h2>
      <form onSubmit={handleLogin} className="space-y-4">
        <input type="email" placeholder="Email" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition">Log In</button>
      </form>
    </div>
  );
};

// 4. PURCHASED COURSES PAGE
const PurchasedCourses = () => {
  const [purchased, setPurchased] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (token) {
      axios.get(`${API_URL}/user/purchasedCourses`, { headers: { token } })
        .then(res => setPurchased(res.data.purchasedCourses || res.data.courses || []))
        .catch(err => console.error(err));
    }
  }, [token]);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8 text-center tracking-tight">
        My Purchased Courses ({purchased.length})
      </h1>
      {purchased.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">You haven't bought any courses yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {purchased.map(course => (
            <div key={course._id} className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
              <p className="text-gray-600 text-sm line-clamp-3">{course.description}</p>
              <div className="mt-4 text-emerald-600 font-semibold flex items-center gap-1">
                ✓ Purchased
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// MAIN APP
function App() {
  const token = localStorage.getItem('token');
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.reload();
  };

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 font-sans text-gray-900">
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm p-4 max-w-6xl mx-auto rounded-2xl mt-4 flex justify-between items-center border border-gray-100">
          <Link to="/" className="text-2xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight">CourseCraft</Link>
          <div className="space-x-4 flex items-center">
            <Link to="/" className="text-gray-600 font-medium hover:text-indigo-600 transition">Courses</Link>
            {token && (
              <Link to="/purchased" className="text-gray-600 font-medium hover:text-indigo-600 transition">My Purchases</Link>
            )}
            {!token ? (
              <>
                <Link to="/login" className="px-4 py-2 text-indigo-600 font-medium hover:text-indigo-700">Login</Link>
                <Link to="/signup" className="px-5 py-2.5 bg-indigo-600 text-white font-medium rounded-xl shadow-sm hover:bg-indigo-700 transition">Signup</Link>
              </>
            ) : (
              <button onClick={handleLogout} className="px-5 py-2.5 bg-red-50 text-red-600 font-medium rounded-xl hover:bg-red-100 transition">Logout</button>
            )}
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/purchased" element={<PurchasedCourses />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;