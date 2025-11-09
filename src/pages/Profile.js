import React, { useState, useEffect } from 'react';
import './Profile.css';

const Profile = ({ setProfileName, setProfileImage }) => {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    role: 'Admin',
    password: '',
  });

  const [preview, setPreview] = useState(null);

  // Load saved profile from localStorage when component mounts
  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem('userProfile'));
    if (savedProfile) {
      setProfile(savedProfile);
      setPreview(savedProfile.image);
      setProfileName(savedProfile.name);
      setProfileImage(savedProfile.image);
    }
  }, [setProfileName, setProfileImage]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setPreview(imageURL);
    }
  };

  const handleSave = () => {
    const updatedProfile = { ...profile, image: preview };
    localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    setProfileName(updatedProfile.name);
    setProfileImage(updatedProfile.image);
    alert('Profile saved successfully!');
  };

  const handleLogout = () => {
    localStorage.removeItem('userProfile');
    setProfile({
      name: '',
      email: '',
      role: 'Admin',
      password: '',
    });
    setPreview(null);
    setProfileName('');
    setProfileImage(null);
    alert('Logged out successfully!');
  };

  return (
    <div className="profile-container">
      <h2 className="profile-title">Profile Setup</h2>

      <div className="profile-form">
        <div className="profile-image">
          <img src={preview || 'https://via.placeholder.com/100'} alt="Profile" />
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </div>

        <div className="profile-fields">
          <label>
            Name
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </label>

          <label>
            Role
            <select name="role" value={profile.role} onChange={handleChange}>
              <option value="Admin">Admin</option>
              <option value="Teacher">Teacher</option>
             
            </select>
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              value={profile.password}
              onChange={handleChange}
              placeholder="Enter new password"
            />
          </label>

          <div className="profile-buttons">
            <button className="save-btn" onClick={handleSave}>Save</button>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
