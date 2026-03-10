import { useState } from 'react';

function MagazineForm({ onMagazineAdded }) {
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState(0);
    const [copies, setCopies] = useState(1);
    const [orderQty, setOrderQty] = useState(0);
    const [currentIssue, setCurrentIssue] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const newMagazine = {
            title,
            price: parseFloat(price) || 0,
            copies: parseInt(copies) || 0,
            orderQty: parseInt(orderQty) || 0,
            currentIssue: currentIssue ? currentIssue + ':00' : null,
        };
        console.log('Sending:', JSON.stringify(newMagazine));
        fetch('/api/magazines', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newMagazine),
        })
            .then(response => {
                if (!response.ok) throw new Error('Failed to save magazine');
                return response.json();
            })
            .then(savedMagazine => {
                alert('Magazine Saved!');
                onMagazineAdded(savedMagazine);
                setTitle('');
                setPrice(0);
                setCopies(1);
                setOrderQty(0);
                setCurrentIssue('');
            })
            .catch(err => alert('Error saving magazine: ' + err.message));
    };

    const fieldStyle = { display: 'flex', flexDirection: 'column', gap: '4px' };
    const labelStyle = { textAlign: 'left', fontSize: '0.9em', fontWeight: 'bold', color: '#333' };

    return (
        <form onSubmit={handleSubmit} style={{ border: '2px solid blue', padding: '20px', marginBottom: '20px' }}>
            <h3>Add New Magazine</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '400px' }}>

                <div style={fieldStyle}>
                    <label htmlFor="mag-title" style={labelStyle}>Title</label>
                    <input id="mag-title" type="text" placeholder="e.g. National Geographic" value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>

                <div style={fieldStyle}>
                    <label htmlFor="mag-price" style={labelStyle}>Price ($)</label>
                    <input id="mag-price" type="number" placeholder="e.g. 9.99" value={price} onChange={(e) => setPrice(e.target.value)} required />
                </div>

                <div style={fieldStyle}>
                    <label htmlFor="mag-copies" style={labelStyle}>Copies</label>
                    <input id="mag-copies" type="number" placeholder="e.g. 50" value={copies} onChange={(e) => setCopies(e.target.value)} required />
                </div>

                <div style={fieldStyle}>
                    <label htmlFor="mag-orderqty" style={labelStyle}>Order Quantity</label>
                    <input id="mag-orderqty" type="number" placeholder="e.g. 200" value={orderQty} onChange={(e) => setOrderQty(e.target.value)} required />
                </div>

                <div style={fieldStyle}>
                    <label htmlFor="mag-issue" style={labelStyle}>Current Issue Date</label>
                    <input id="mag-issue" type="datetime-local" value={currentIssue} onChange={(e) => setCurrentIssue(e.target.value)} />
                </div>

                <button type="submit">Save to Database</button>
            </div>
        </form>
    );
}

export default MagazineForm;