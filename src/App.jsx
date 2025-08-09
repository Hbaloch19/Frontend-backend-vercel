import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [items, setItems] = useState([]);
  const [editId, setEditId] = useState('');
  const [search, setSearch] = useState(''); // 🔍 Search state added

  // Load items on initial render
  useEffect(() => {
    axios.get('http://localhost:5000/items')
      .then(res => setItems(res.data))
      .catch(err => console.error(err));
  }, []);

  // Save (Add or Update)
  function save(e) {
    e.preventDefault();
    if (!text.trim()) return;

    if (editId) {
      axios.put(`http://localhost:5000/items/${editId}`, { name: text })
        .then(() => reload())
        .catch(err => console.error(err));
    } else {
      axios.post('http://localhost:5000/items', { name: text, completed: false })
        .then(() => reload())
        .catch(err => console.error(err));
    }
  }

  // Delete item
  function del(id) {
    axios.delete(`http://localhost:5000/items/${id}`)
      .then(() => reload())
      .catch(err => console.error(err));
  }

  // Toggle complete
  function toggleComplete(id, completed) {
    axios.put(`http://localhost:5000/items/${id}`, { completed })
      .then(() => reload())
      .catch(err => console.error(err));
  }

  // Reload list and clear form
  function reload() {
    axios.get('http://localhost:5000/items')
      .then(res => {
        setItems(res.data);
        setText('');
        setEditId('');
      })
      .catch(err => console.error(err));
  }

  // Edit item
  function editItem(item) {
    setText(item.name);
    setEditId(item._id);
  }

  // Filtered list based on search
  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Todo List</h1>

      {/* 🔍 Search input */}
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: '100%',
          padding: '10px 15px',
          borderRadius: '10px',
          marginBottom: '20px',
          border: '1px solid #ccc',
          fontSize: '16px',
          color:'black'
        }}
      />

      <form onSubmit={save}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          placeholder="Enter a task"
        />
        <button type="submit">
          {editId ? 'Update' : 'Add'}
        </button>
      </form>

      <ul>
        {filteredItems.map((i) => (
          <li key={i._id}>
            <input
              type="checkbox"
              checked={i.completed}
              onChange={() => toggleComplete(i._id, !i.completed)}
              style={{ marginRight: '10px' }}
            />
            <span
              style={{
                flex: 1,
                textDecoration: i.completed ? 'line-through' : 'none',
                color: i.completed ? '#888' : '#000'
              }}
            >
              {i.name}
            </span>
            <button onClick={() => editItem(i)}>Edit</button>
            <button onClick={() => del(i._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
