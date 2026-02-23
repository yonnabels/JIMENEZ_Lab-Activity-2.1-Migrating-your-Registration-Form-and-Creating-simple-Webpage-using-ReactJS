import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    dob: "",
    contactNumber: "",
    address: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!form.firstName) newErrors.firstName = "First name is required";
    if (!form.lastName) newErrors.lastName = "Last name is required";
    if (!form.email) newErrors.email = "Email is required";
    if (form.password.length < 8) newErrors.password = "Minimum 8 characters";
    if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    if (!form.gender) newErrors.gender = "Select gender";
    if (!form.dob) newErrors.dob = "Date of birth required";
    if (!form.contactNumber) newErrors.contactNumber = "Contact number required";
    if (!form.address) newErrors.address = "Address required";

    setErrors(newErrors);

if (Object.keys(newErrors).length === 0) {
      alert("Registration Successful!");
      navigate("/");
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        gender: "",
        dob: "",
        contactNumber: "",
        address: ""
      });
    }
  };

  return (
    <div className="container">
      <div className="form-wrapper">
        <div className="form-header">
          <h1>Create Account</h1>
          <p>Please fill in your information to register</p>
        </div>

        <form id="registrationForm" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input id="firstName" name="firstName" type="text" value={form.firstName} onChange={handleChange} />
              <span id="firstNameError" className="error-message">{errors.firstName}</span>
            </div>

            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input id="lastName" name="lastName" type="text" value={form.lastName} onChange={handleChange} />
              <span id="lastNameError" className="error-message">{errors.lastName}</span>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
              <span id="emailError" className="error-message">{errors.email}</span>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" value={form.password} onChange={handleChange} />
              <span id="passwordError" className="error-message">{errors.password}</span>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input id="confirmPassword" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} />
              <span id="confirmPasswordError" className="error-message">{errors.confirmPassword}</span>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Gender</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input type="radio" name="gender" value="male" onChange={handleChange} />
                  Male
                </label>
                <label className="radio-label">
                  <input type="radio" name="gender" value="female" onChange={handleChange} />
                  Female
                </label>
                <label className="radio-label">
                  <input type="radio" name="gender" value="other" onChange={handleChange} />
                  Other
                </label>
              </div>
              <span id="genderError" className="error-message">{errors.gender}</span>
            </div>

            <div className="form-group">
              <label htmlFor="dob">Date of Birth</label>
              <input id="dob" name="dob" type="date" value={form.dob} onChange={handleChange} />
              <span id="dobError" className="error-message">{errors.dob}</span>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="contactNumber">Contact Number</label>
              <input id="contactNumber" name="contactNumber" type="tel" value={form.contactNumber} onChange={handleChange} />
              <span id="contactNumberError" className="error-message">{errors.contactNumber}</span>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="address">Address</label>
              <textarea id="address" name="address" value={form.address} onChange={handleChange}></textarea>
              <span id="addressError" className="error-message">{errors.address}</span>
            </div>
          </div>

          <button type="submit" className="submit-btn">Create Account</button>
        </form>
      </div>
    </div>
  );
}

export default Register;