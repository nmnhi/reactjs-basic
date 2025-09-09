import React from 'react';
import { useParams } from 'react-router-dom';

const Info = () => {
  const { username } = useParams();
  return <div>Hello {username}</div>;
};

export default Info;
