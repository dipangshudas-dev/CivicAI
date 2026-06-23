import { useState, useRef } from 'react';
import { Upload, X, MapPin, CheckCircle, Clock, Tag, FileText, User } from 'lucide-react';
import './ReportIssue.css';

const CATEGORIES = [
  'Pothole',
  'Garbage',
  'Water Leakage',
  'Streetlight',
  'Road Damage',
  'Other',
];

function generateIssueId() {
  return 'CIV-' + Math.floor(1000 + Math.random() * 9000);
}

function formatTime(date) {
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export default function ReportIssue() {
  const [form, setForm] = useState({
    title: '',
    category: '',
    description: '',
    location: '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [issueCard, setIssueCard] = useState(null);
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const isFormValid =
    form.title.trim() &&
    form.category &&
    form.description.trim() &&
    form.location.trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    const card = {
      id: generateIssueId(),
      title: form.title,
      category: form.category,
      description: form.description,
      location: form.location,
      imagePreview: imagePreview,
      status: 'Pending Verification',
      createdAt: formatTime(new Date()),
      reporter: 'Priya Sharma',
    };
    setIssueCard(card);
    setSubmitted(true);
  };

  const handleReportAnother = () => {
    setForm({ title: '', category: '', description: '', location: '' });
    setImageFile(null);
    setImagePreview(null);
    setSubmitted(false);
    setIssueCard(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // ── Success State ──
  if (submitted && issueCard) {
    return (
      <div className="report-page">
        <div className="report-success card">
          <div className="success-icon-wrap">
            <CheckCircle size={48} />
          </div>
          <h2>Issue Reported Successfully</h2>
          <p className="text-gray">
            Your report has been submitted and is now awaiting community verification.
          </p>
        </div>

        <div className="issue-card card">
          <div className="issue-card-header">
            <div>
              <span className="issue-card-id">{issueCard.id}</span>
              <h3 className="issue-card-title">{issueCard.title}</h3>
            </div>
            <span className="badge badge-warning">{issueCard.status}</span>
          </div>

          <div className="issue-card-body">
            <div className="issue-card-meta">
              <div className="meta-item">
                <Tag size={16} />
                <span>{issueCard.category}</span>
              </div>
              <div className="meta-item">
                <MapPin size={16} />
                <span>{issueCard.location}</span>
              </div>
              <div className="meta-item">
                <Clock size={16} />
                <span>{issueCard.createdAt}</span>
              </div>
              <div className="meta-item">
                <User size={16} />
                <span>{issueCard.reporter}</span>
              </div>
            </div>

            {issueCard.description && (
              <div className="issue-card-description">
                <FileText size={16} />
                <p>{issueCard.description}</p>
              </div>
            )}

            {issueCard.imagePreview && (
              <div className="issue-card-image">
                <img src={issueCard.imagePreview} alt="Reported issue" />
              </div>
            )}
          </div>
        </div>

        <button className="btn btn-primary" onClick={handleReportAnother}>
          Report Another Issue
        </button>
      </div>
    );
  }

  // ── Report Form ──
  return (
    <div className="report-page">
      <div className="report-header">
        <h2>Report an Issue</h2>
        <p className="text-gray">
          Help improve your neighborhood by reporting infrastructure problems. Fill in the details below.
        </p>
      </div>

      <div className="report-layout">
        {/* Left Column: Form */}
        <form className="report-form card" onSubmit={handleSubmit}>
          <h3 className="form-section-title">Issue Details</h3>

          <div className="input-group">
            <label htmlFor="report-title">Issue Title</label>
            <input
              type="text"
              id="report-title"
              name="title"
              placeholder="e.g. Large pothole near bus stop"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="report-category">Category</label>
            <select
              id="report-category"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Select a category
              </option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label htmlFor="report-description">Description</label>
            <textarea
              id="report-description"
              name="description"
              rows="4"
              placeholder="Describe the issue in detail..."
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="report-location">Location</label>
            <div className="location-input-wrap">
              <MapPin size={16} className="location-icon" />
              <input
                type="text"
                id="report-location"
                name="location"
                placeholder="e.g. 5th Ave & Market St, Ward 12"
                value={form.location}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="input-group">
            <label>Attach Photo (optional)</label>
            <div
              className="upload-area"
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              aria-label="Upload an image"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
              }}
            >
              <Upload size={24} />
              <span>Click to upload an image</span>
              <span className="upload-hint">JPG, PNG up to 10 MB</span>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleImageSelect}
              hidden
              aria-hidden="true"
            />
          </div>

          {/* Image Preview */}
          {imagePreview && (
            <div className="image-preview-section">
              <div className="image-preview-container">
                <img src={imagePreview} alt="Selected issue" />
                <button
                  type="button"
                  className="image-remove-btn"
                  onClick={handleRemoveImage}
                  aria-label="Remove image"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="image-filename text-gray">{imageFile?.name}</p>
            </div>
          )}

          <button type="submit" className="btn btn-primary submit-btn" disabled={!isFormValid}>
            Submit Report
          </button>
        </form>

        {/* Right Column: Summary Preview */}
        <div className="report-summary card">
          <h3 className="form-section-title">Report Summary</h3>

          {!isFormValid && !imagePreview ? (
            <p className="summary-empty text-gray">
              Fill in the form to see a preview of your report before submitting.
            </p>
          ) : (
            <div className="summary-content">
              {form.title && (
                <div className="summary-row">
                  <span className="summary-label">Title</span>
                  <span className="summary-value">{form.title}</span>
                </div>
              )}
              {form.category && (
                <div className="summary-row">
                  <span className="summary-label">Category</span>
                  <span className="badge">{form.category}</span>
                </div>
              )}
              {form.description && (
                <div className="summary-row">
                  <span className="summary-label">Description</span>
                  <span className="summary-value summary-desc">{form.description}</span>
                </div>
              )}
              {form.location && (
                <div className="summary-row">
                  <span className="summary-label">Location</span>
                  <span className="summary-value">{form.location}</span>
                </div>
              )}
              {imagePreview && (
                <div className="summary-row summary-image-row">
                  <span className="summary-label">Photo</span>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="summary-image"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
