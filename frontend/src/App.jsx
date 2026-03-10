import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import Navbar from './Navbar'
import Home from './Home'
import Book from './Book'
import BookForm from './BookForm'
import Magazine from './Magazine'
import MagazineForm from './MagazineForm'
import AudioBook from './AudioBook'
import AudioBookForm from './AudioBookForm'
import './App.css'

function App() {
    const [books, setBooks] = useState([]);
    const [magazines, setMagazines] = useState([]);
    const [audioBooks, setAudioBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch('/api/books').then(res => res.json()),
            fetch('/api/magazines').then(res => res.json()),
            fetch('/api/audiobooks').then(res => res.json())
        ]).then(([booksData, magazinesData, audioBooksData]) => {
            setBooks(booksData);
            setMagazines(magazinesData);
            setAudioBooks(audioBooksData);
            setLoading(false);
        });
    }, []);

    // --- Book Handlers ---
    const handleAddBook = (newBook) => {
        setBooks([...books, newBook]);
    };

    const handleDeleteBook = (id) => {
        if (!window.confirm("Delete this book?")) return;
        fetch(`/api/books/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) setBooks(books.filter(b => b.id !== id));
            });
    };

    const handleUpdateBook = (id, updatedData) => {
        fetch(`/api/books/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(savedBook => {
                setBooks(books.map(b => (b.id === id ? savedBook : b)));
            });
    };

    // --- Magazine Handlers ---
    const handleAddMagazine = (newMagazine) => {
        setMagazines([...magazines, newMagazine]);
    };

    const handleDeleteMagazine = (id) => {
        if (!window.confirm("Delete this magazine?")) return;
        fetch(`/api/magazines/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.ok) setMagazines(magazines.filter(m => m.id !== id));
            });
    };

    const handleUpdateMagazine = (id, updatedData) => {
        fetch(`/api/magazines/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData)
        })
            .then(res => res.json())
            .then(savedMagazine => {
                setMagazines(magazines.map(m => (m.id === id ? savedMagazine : m)));
            });
    };

    // --- AudioBook handlers ---
    const handleAddAudioBook = (newAB) => setAudioBooks([...audioBooks, newAB]);

    const handleDeleteAudioBook = (id) => {
        if (!window.confirm("Delete this audiobook?")) return;
        fetch(`/api/audiobooks/${id}`, { method: 'DELETE' })
            .then(res => { if (res.ok) setAudioBooks(audioBooks.filter(ab => ab.id !== id)); });
    };

    const handleUpdateAudioBook = (id, updatedData) => {
        fetch(`/api/audiobooks/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData),
        })
            .then(res => res.json())
            .then(saved => setAudioBooks(audioBooks.map(ab => (ab.id === id ? saved : ab))));
    };


    if (loading) return <h2>Loading...</h2>;

    return (
        <div className="app-container" style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <Navbar />

            <Routes>
                {/* Home Page */}
                <Route path="/" element={<Home />} />

                {/* Book Inventory */}
                <Route path="/inventory" element={
                    <div className="book-list">
                        <h1>Current Book Inventory</h1>
                        {books.map((b) => (
                            <Book key={b.id} {...b} onDelete={handleDeleteBook} onUpdate={handleUpdateBook} />
                        ))}
                    </div>
                } />

                {/* Add Book */}
                <Route path="/add" element={
                    <div>
                        <h1>Add to Library</h1>
                        <BookForm onBookAdded={handleAddBook} />
                    </div>
                } />

                {/* Magazine Inventory */}
                <Route path="/magazines" element={
                    <div className="magazine-list">
                        <h1>Magazine Inventory</h1>
                        {magazines.map((m) => (
                            <Magazine key={m.id} {...m} onDelete={handleDeleteMagazine} onUpdate={handleUpdateMagazine} />
                        ))}
                    </div>
                } />

                {/* Add Magazine */}
                <Route path="/magazines/add" element={
                    <div>
                        <h1>Add New Magazine</h1>
                        <MagazineForm onMagazineAdded={handleAddMagazine} />
                    </div>
                } />


                <Route path="/audiobooks" element={
                    <div>
                        <h1>🎧 AudioBook Inventory</h1>
                        {audioBooks.map(ab => (
                            <AudioBook key={ab.id} {...ab} onDelete={handleDeleteAudioBook} onUpdate={handleUpdateAudioBook} />
                        ))}
                    </div>
                } />

                <Route path="/audiobooks/add" element={
                    <div>
                        <h1>Add New AudioBook</h1>
                        <AudioBookForm onAudioBookAdded={handleAddAudioBook} />
                    </div>
                } />
            </Routes>


        </div>
    )
}

export default App