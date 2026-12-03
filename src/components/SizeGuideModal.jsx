import { X } from 'lucide-react';
import './Modal.css';

const SIZE_CHART = [
  { size: 'XS', chest: '36"', shoulder: '16.5"', waist: '30"', sleeve: '24"' },
  { size: 'S', chest: '38"', shoulder: '17.2"', waist: '32"', sleeve: '24.5"' },
  { size: 'M', chest: '40"', shoulder: '18.0"', waist: '34"', sleeve: '25"' },
  { size: 'L', chest: '42"', shoulder: '18.7"', waist: '36"', sleeve: '25.5"' },
  { size: 'XL', chest: '44"', shoulder: '19.5"', waist: '38"', sleeve: '26"' },
  { size: 'XXL', chest: '46"', shoulder: '20.2"', waist: '40"', sleeve: '26.5"' },
];

export default function SizeGuideModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card size-guide-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close size guide"
        >
          <X size={18} />
        </button>

        <h2>Atelier Tailoring Size Guide</h2>
        <p className="size-guide-sub">
          Measurements are in inches. For a relaxed ceremonial drape, choose one size up.
        </p>

        <div className="size-table-wrap">
          <table className="size-table">
            <thead>
              <tr>
                <th>Size</th>
                <th>Chest</th>
                <th>Shoulder</th>
                <th>Waist</th>
                <th>Sleeve</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_CHART.map((row) => (
                <tr key={row.size}>
                  <td><strong>{row.size}</strong></td>
                  <td>{row.chest}</td>
                  <td>{row.shoulder}</td>
                  <td>{row.waist}</td>
                  <td>{row.sleeve}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
