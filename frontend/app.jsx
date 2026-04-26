import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/books";

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    price: "",
    publishedYear: "",
    colour: ""
  });

  const fetchBooks = async () => {
    const res = await axios.get(API);
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addBook = async () => {
    if (!form.title || !form.author || !form.category) {
      alert("All fields required");
      return;
    }

    await axios.post(API, form);
    fetchBooks();
  };

  const deleteBook = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchBooks();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Book Manager</h1>

      <input name="title" placeholder="Title" onChange={handleChange} />
      <input name="author" placeholder="Author" onChange={handleChange} />
      <input name="category" placeholder="Category" onChange={handleChange} />
      <input name="price" type="number" placeholder="Price" onChange={handleChange} />
      <input name="publishedYear" type="number" placeholder="Year" onChange={handleChange} />
      <input name="colour" placeholder="book colour" onChange={handleChange} />

      <button onClick={addBook}>Add Book</button>

      <hr />

      {books.map((b) => (
        <div key={b._id}>
          <h3>{b.title}</h3>
          <p>{b.author}</p>
          <p>{b.category}</p>
          <p>{b.price}</p>
          <p>{b.publishedYear}</p>
          <p>{b.colour}</p>

          <button onClick={() => deleteBook(b._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;