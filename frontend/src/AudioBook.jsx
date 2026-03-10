import { useState } from 'react';

function AudioBook({ id, title, author, price, downloadUrl, narrator, onDelete, onUpdate }) {
    const [isEditing, setIsEditing] = useState(false);
    const [tempTitle, setTempTitle] = useState(title);
    const [tempAuthor, setTempAuthor] = useState(author);
    const [tempPrice, setTempPrice] = useState(price);
    const [tempDownloadUrl, setTempDownloadUrl] = useState(downloadUrl);
    const [tempNarrator, setTempNarrator] = useState(narrator);

    const handleSave = () => {
        const updated = {
            id,
            title: tempTitle,
            author: tempAuthor,
            price: parseFloat(tempPrice),
            downloadUrl: tempDownloadUrl,
            narrator: tempNarrator,
        };
        onUpdate(id, updated);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setTempTitle(title);
        setTempAuthor(author);
        setTempPrice(price);
        setTempDownloadUrl(downloadUrl);
        setTempNarrator(narrator);
        setIsEditing(false);
    };

    const inputStyle = {
        display: 'block',
        marginBottom: '6px',
        padding: '4px 8px',
        width: '100%',
        boxSizing: 'border-box',
        borderRadius: '4px',
        border: '1px solid #555',
        background: '#2a2a2a',
        color: 'white',
    };

    return (
        <div style={{
            border: '1px solid #444',
            borderRadius: '8px',
            padding: '16px',
            marginBottom: '12px',
            background: '#1e1e1e',
        }}>
            {isEditing ? (
                <div>
                    <input style={inputStyle} value={tempTitle} onChange={e => setTempTitle(e.target.value)} placeholder="Title" />
                    <input style={inputStyle} value={tempAuthor} onChange={e => setTempAuthor(e.target.value)} placeholder="Author" />
                    <input style={inputStyle} type="number" value={tempPrice} onChange={e => setTempPrice(e.target.value)} placeholder="Price" />
                    <input style={inputStyle} value={tempDownloadUrl} onChange={e => setTempDownloadUrl(e.target.value)} placeholder="Download URL" />
                    <input style={inputStyle} value={tempNarrator} onChange={e => setTempNarrator(e.target.value)} placeholder="Narrator" />
                    <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                        <button onClick={handleSave} style={{ background: '#2a7a2a', color: 'white', border: 'none', padding: '6px 14px', borderRadius: '4px', cursor: 'pointer' }}>💾 Save</button>
                        <button onClick={handleCancel} style={{ background: '#555', color: 'white', border: 'none', padding: '6px 14px', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
                    </div>
                </div>
            ) : (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <strong style={{ fontSize: '1.1em' }}>🎧 {title}</strong>
                        <div style={{ color: '#aaa', marginTop: '4px' }}>by {author} &nbsp;·&nbsp; Narrated by <em>{narrator}</em></div>
                        <div style={{ marginTop: '4px' }}>${parseFloat(price).toFixed(2)}</div>
                        {downloadUrl && (
                            <a href={downloadUrl} style={{ color: '#646cff', fontSize: '0.85em' }} target="_blank" rel="noreferrer">
                                🔗 Download Link
                            </a>
                        )}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={() => setIsEditing(true)} style={{ background: '#333', color: 'white', border: '1px solid #555', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' }}>✏️ Edit</button>
                        <button onClick={() => onDelete(id)} style={{ background: '#7a2a2a', color: 'white', border: 'none', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' }}>🗑️ Delete</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AudioBook;