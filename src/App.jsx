import { useState } from 'react';
import './App.css';

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmError, setConfirmError] = useState("");

  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(value)) {
      setEmailError("Invalid email address");
    } else {
      setEmailError("");
    }
  };

  const validatePassword = (value) => {
    if (value.length < 8) {
      setPasswordError("Password must be at least 8 characters");
    } else {
      setPasswordError("");
    }
  };

  const validateConfirm = (value) => {
    if (value !== password) {
      setConfirmError("Passwords do not match");
    } else {
      setConfirmError("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!emailError && !passwordError && !confirmError && email && password && confirm) {
      alert("Form submitted successfully!");
    } else {
      alert("Can't submit the form");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor='email'>Email:</label><br/>
      <input 
        type="email" 
        id="email" 
        value={email} 
        onChange={(e) => { setEmail(e.target.value); validateEmail(e.target.value); }} 
        className={emailError ? "invalid" : "valid"}
        required 
      />
      {emailError && <p className="error">{emailError}</p>}
      <br/>

      <label htmlFor='password'>Password:</label><br/>
      <input 
        type="password" 
        id="password" 
        value={password} 
        onChange={(e) => { setPassword(e.target.value); validatePassword(e.target.value); }} 
        className={passwordError ? "invalid" : "valid"}
        required 
      />
      {passwordError && <p className="error">{passwordError}</p>}
      <br/>

      <label htmlFor='confirm_password'>Confirm Password:</label><br/>
      <input 
        type="password" 
        id="confirm_password" 
        value={confirm} 
        onChange={(e) => { setConfirm(e.target.value); validateConfirm(e.target.value); }} 
        className={confirmError ? "invalid" : "valid"}
        required 
      />
      {confirmError && <p className="error">{confirmError}</p>}
      <br/>

      <button type="submit">Sign Up</button>
    </form>
  )
}

export default App;
