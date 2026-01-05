import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import MedicineCard from '../components/MedicineCard';

function Dashboard() {
    const { token, logout } = useContext(AuthContext);
    const [medicines, setMedicines] = useState([]);
    const [showForm, setShowForm] = useState(false);

    // Form State
    const [name, setName] = useState('');
    const [dosage, setDosage] = useState('');
    const [type, setType] = useState('Tablet');
    const [times, setTimes] = useState(''); // Comma separated for simplicity in UI, or multiple inputs
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const API_URL = import.meta.env.VITE_API_URL;

    useEffect(() => {
        fetchMedicines();

        // Request Notification Permission
        if (Notification.permission !== 'granted') {
            Notification.requestPermission();
        }

        // Reminder Timer
        const interval = setInterval(checkReminders, 60000); // Check every minute
        return () => clearInterval(interval);
    }, [medicines]); // Re-run if medicines change, but ideally just check existing state

    const fetchMedicines = async () => {
        try {
            const res = await fetch(`${API_URL}/medicines`, {
                headers: { 'Authorization': token }
            });
            const data = await res.json();
            if (res.ok) setMedicines(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this medicine?')) return;
        try {
            await fetch(`${API_URL}/medicines/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': token }
            });
            fetchMedicines();
        } catch (err) {
            console.error(err);
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        const frequency = times.split(',').map(t => t.trim());

        try {
            const res = await fetch(`${API_URL}/medicines`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': token
                },
                body: JSON.stringify({ name, dosage, type, frequency, startDate, endDate })
            });
            if (res.ok) {
                setShowForm(false);
                resetForm();
                fetchMedicines();
            } else {
                alert('Failed to add medicine');
            }
        } catch (err) {
            console.error(err);
        }
    };

    const resetForm = () => {
        setName('');
        setDosage('');
        setTimes('');
        setStartDate('');
        setEndDate('');
    };

    const checkReminders = () => {
        const now = new Date();
        const currentTime = now.toTimeString().slice(0, 5); // "HH:MM"

        medicines.forEach(med => {
            // Check date range
            const start = new Date(med.startDate);
            const end = med.endDate ? new Date(med.endDate) : null;
            if (now < start || (end && now > end)) return;

            // Check time
            if (med.frequency.includes(currentTime)) {
                new Notification(`Time to take ${med.name}`, {
                    body: `Dosage: ${med.dosage}. Type: ${med.type}`,
                });
                alert(`REMINDER: Take ${med.name} (${med.dosage}) now!`);
            }
        });
    };

    return (
        <div className="container">
            <header className="dashboard-header">
                <h1>My Medicines</h1>
                <button onClick={logout} className="btn-secondary">Logout</button>
            </header>

            <button className="btn-primary huge-btn" onClick={() => setShowForm(!showForm)}>
                {showForm ? 'Close Form' : 'Add New Medicine'}
            </button>

            {showForm && (
                <div className="card form-card">
                    <h2>Add Medicine</h2>
                    <form onSubmit={handleAdd}>
                        <div className="form-group">
                            <label>Medicine Name</label>
                            <input value={name} onChange={e => setName(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label>Dosage (e.g., 1 pill)</label>
                            <input value={dosage} onChange={e => setDosage(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label>Type</label>
                            <select value={type} onChange={e => setType(e.target.value)}>
                                <option>Tablet</option>
                                <option>Syrup</option>
                                <option>Injection</option>
                                <option>Drops</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Times (HH:MM, comma separated)</label>
                            <input
                                value={times}
                                onChange={e => setTimes(e.target.value)}
                                placeholder="08:00, 20:00"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Start Date</label>
                            <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required />
                        </div>
                        <div className="form-group">
                            <label>End Date (Optional)</label>
                            <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
                        </div>
                        <button type="submit" className="btn-success large-btn">Save Medicine</button>
                    </form>
                </div>
            )}

            <div className="medicine-list">
                {medicines.map(med => (
                    <MedicineCard key={med._id} medicine={med} onDelete={handleDelete} />
                ))}
            </div>
        </div>
    );
}

export default Dashboard;
