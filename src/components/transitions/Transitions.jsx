import React, { useState, useTransition } from 'react';

const SearchResults = ({ query }) => {
  const items = [];
  if (query) {
    for (let i = 0; i < 1000; i++) {
      items.push(
        <li key={i}>
          Result for {query} - {i}
        </li>
      );
    }
  }

  return <ul>{items}</ul>;
};

const Transitions = () => {
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState();

  const handleChange = (event) => {
    setInput(event.target.value);

    startTransition(() => {
      setQuery(event.target.value);
    });
  };
  return (
    <div className='w-full bg-gray-100 h-svh p-6'>
      <input
        type='text'
        value={input}
        onChange={handleChange}
        placeholder='Type to search...'
        className='border border-gray-400 rounded-[8px] p-3 hover:border-blue-400 focus:border-blue-500'
      />
      {isPending && <p>Loading...</p>}
      <div>
        <SearchResults query={query} />
      </div>
    </div>
  );
};

export default Transitions;
