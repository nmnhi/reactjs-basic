import React, { useState } from 'react';

const MultipleInput = () => {
  const [inputs, setInputs] = useState({});

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({
      ...values,
      [name]: value
    })); /* sử dụng callback function để truy cập giá trị hiện tại của inputs (values) 1 cách an toàn
    tránh lỗi khi state chưa cập nhật kịp thời do React cập nhật bất đồng bộ*/
  };

  return (
    <>
      <form>
        <div>
          <label>First name</label>
          <input
            type='text'
            name='firstName'
            value={inputs.firstName}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Last name</label>
          <input
            type='text'
            name='lastName'
            value={inputs.lastName}
            onChange={handleChange}
          />
        </div>
      </form>
      <p>First name: {inputs.firstName}</p>
      <p>Last name: {inputs.lastName}</p>
    </>
  );
};

export default MultipleInput;
