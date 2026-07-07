import { useState } from 'react';
import './App.css'; 

function App() {
  const [activeForm, setActiveForm] = useState('login');

  return (
    <div className="container">
      <div className={`form-box ${activeForm === 'login' ? 'active' : ''}`} id="login-form">
        <form onSubmit={(e) => e.preventDefault()}>
          <h2>Login</h2>
          <input type="email" name="email" placeholder="Email" required />
          <input type="password" name="password" placeholder="Password" required />
          <button type="submit" name="login">Login</button>
          <p>Don't have an account? <a href="#" onClick={() => setActiveForm('register')}>Register</a></p>
        </form>
      </div>

      <div className={`form-box ${activeForm === 'register' ? 'active' : ''}`} id="register-form">
        <form onSubmit={(e) => e.preventDefault()}>
          <h2>Register</h2>
          <input type="text" name="name" placeholder="Name" required />
          <input type="text" name="lastname" placeholder="Lastname" required />
          <input type="email" name="email" placeholder="Email" required />
          <input type="password" name="password" placeholder="Password" required />
          <input type="number" name="phone" placeholder="+998" />
          
          <select name="gender" required>
            <option value="">Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          
          <select name="role" required>
            <option value="">-- Select Role--</option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          
          <button type="submit" name="register">Register</button>
          <p>Already have an account? <a href="#" onClick={() => setActiveForm('login')}>Login</a></p>
        </form>
      </div>
    </div>
  );
}

export default App;