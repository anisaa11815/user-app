import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserCard from './UserCard';
import { useNavigate } from 'react-router-dom';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div>
        {filteredUsers.map(user => (
          <UserCard
            key={user.id}
            user={user}
            onClick={() => navigate(`/user/${user.id}`)}

          />
        ))}
      </div>
    </div>
  );
};

export default UserList;
