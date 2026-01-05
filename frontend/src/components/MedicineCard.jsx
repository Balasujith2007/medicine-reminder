function MedicineCard({ medicine, onDelete }) {
    return (
        <div className="card medicine-card">
            <div>
                <h2>{medicine.name}</h2>
                <p><strong>Dosage:</strong> {medicine.dosage}</p>
                <p><strong>Type:</strong> {medicine.type}</p>
                <p><strong>Times:</strong> {medicine.frequency.join(', ')}</p>
                <p><strong>Dates:</strong> {new Date(medicine.startDate).toLocaleDateString()} - {medicine.endDate ? new Date(medicine.endDate).toLocaleDateString() : 'Ongoing'}</p>
            </div>
            <button
                className="btn-danger large-btn"
                onClick={() => onDelete(medicine._id)}
            >
                DELETE
            </button>
        </div>
    );
}

export default MedicineCard;
