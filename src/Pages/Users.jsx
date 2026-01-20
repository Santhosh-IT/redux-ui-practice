import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteUser } from '../slices/userSlice';

const Users = () => {
  const users = useSelector((state) => state.userInfo.users);
  const dispatch=useDispatch()

  const deleteUserInfo=(index)=>{
      dispatch(deleteUser(index))
  }

  console.log(users);

  return (
    <div>
      {users?.map((user, index) => (
        <div key={index}>
          <h1>{user.name}</h1>
          <h1>{user.age}</h1>
          <h1>{user.email}</h1>
          <h1>{user.contact}</h1>
          <button onClick={()=>deleteUserInfo(index)}>delete</button>
          
        </div>
      ))}
    </div>
  );
};

export default Users;
