import React from 'react';

const UserCard = ({ user, onClick }) => {
  return (
    <div onClick={onClick} style={{
      border: '1px solid #ccc',
      padding: '10px',
      margin: '10px',
      cursor: 'pointer'
    }}>
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Company: {user.company.name}</p>
    </div>
  );
};

export default UserCard;
