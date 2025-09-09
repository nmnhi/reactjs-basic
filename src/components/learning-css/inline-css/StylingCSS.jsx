import React from 'react';

const StylingCSS = () => {
  const myStyle = {
    color: 'white',
    backgroundColor: 'black',
    padding: '10px',
    borderRadius: '8px',
    textAlign: 'center',
    marginTop: '10px'
  };
  return (
    <>
      <h1
        style={{
          color: 'red',
          backgroundColor: 'DodgeBlue',
          padding: '10px',
          borderRadius: '8px'
        }}
      >
        Hello Style!
      </h1>
      <p style={myStyle}>Add a little style!</p>
    </>
  );
};

export default StylingCSS;
