import { useState } from 'react';

function AudioBookForm({ onAudioBookAdded }) {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [price, setPrice] = useState('');
    const [downloadUrl, setDownloadUrl] = useState('');
    const [narrator, setNarrator] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const newAudioBook = {
            title,
            author,
            price: parseFloat(price),
            downloadUrl,
            narrator,
        };

        fetch('/api/audiobooks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newAudioBook),
        })
            .then(res => res.json())
            .then(saved => {
                alert('AudioBook Saved!');
                onAudioBookAdded(saved);
                setTitle('');
                setAuthor('');
                setPrice('');
                setDownloadUrl('');
                setNarrator('');
            });
    };

    const inputStyle = {
        display: 'block',
        marginBottom: '10px',
        padding: '8px 10px',
        width: '100%',
        boxSizing: 'border-box',
        borderRadius: '6px',
        border: '1px solid #555',
        background: '#2a2a2a',
        color: 'white',
        fontSize: '0.95em',
    };

    return (
        <form onSubmit={handleSubmit} style={{ border: '2px solid #646cff', borderRadius: '10px', padding: '24px', marginBottom: '24px', background: '#1a1a2e' }}>
            <h3 style={{ marginTop: 0 }}>🎧 Add New AudioBook</h3>
            <input style={inputStyle} type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
            <input style={inputStyle} type="text" placeholder="Author" value={author} onChange={e => setAuthor(e.target.value)} required />
            <input style={inputStyle} type="number" step="0.01" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} required />
            <input style={inputStyle} type="text" placeholder="Download URL" value={downloadUrl} onChange={e => setDownloadUrl(e.target.value)} />
            <input style={inputStyle} type="text" placeholder="Narrator" value={narrator} onChange={e => setNarrator(e.target.value)} required />
            <button type="submit" style={{ background: '#646cff', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '6px', cursor: 'pointer', fontSize: '1em' }}>
                💾 Save AudioBook
            </button>
        </form>
    );
}

export default AudioBookForm;