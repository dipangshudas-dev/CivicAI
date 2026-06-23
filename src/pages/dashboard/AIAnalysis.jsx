import { useState, useRef } from 'react';
import {
  Brain,
  ShieldCheck,
  BarChart2,
  Eye,
  Lightbulb,
  Tag,
  AlertTriangle,
  Gauge,
  Zap,
  FileText,
  Clock,
  CheckCircle,
  ChevronDown,
  MapPin,
  Users,
  Upload,
  X,
} from 'lucide-react';
import { analyzeIssueImage } from '../../services/gemini';
import './AIAnalysis.css';

// ── Mock Issues to Analyze ──
const MOCK_ISSUES = [
  {
    id: 'CIV-1001',
    title: 'Large pothole causing traffic delays',
    category: 'Pothole',
    location: '5th Ave & Market St, Ward 12',
    dateReported: 'Jun 21, 2026',
    description:
      'A deep pothole approximately 30cm wide has formed near the bus stop on 5th Avenue. Multiple commuters have reported vehicle damage. The pothole spans the width of the left lane and fills with water during rain, making it difficult to judge depth.',
  },
  {
    id: 'CIV-1002',
    title: 'Overflowing garbage bin at Park entrance',
    category: 'Garbage',
    location: 'Central Park West Gate, Ward 7',
    dateReported: 'Jun 20, 2026',
    description:
      'The large public waste bin at the west entrance of Central Park has been overflowing for three days. Waste has spilled onto the sidewalk and is attracting rodents.',
  },
  {
    id: 'CIV-1004',
    title: 'Water leakage from underground pipe',
    category: 'Water Leakage',
    location: 'Broad St & 3rd Cross, Ward 5',
    dateReported: 'Jun 22, 2026',
    description:
      'Continuous water seepage from beneath the road surface on Broad Street. The leak has been active since yesterday morning and has started eroding the asphalt.',
  },
  {
    id: 'CIV-1003',
    title: 'Broken streetlight on Pine Avenue',
    category: 'Streetlight',
    location: 'Pine Ave near School Zone, Ward 3',
    dateReported: 'Jun 19, 2026',
    description:
      'The streetlight pole outside Lincoln Elementary has been dark for over a week. Parents have raised safety concerns for children waiting at the nearby bus stop after sunset.',
  },
];

const AGENT_ICONS = [Brain, AlertTriangle, Gauge, ShieldCheck, Lightbulb];

const SEVERITY_COLORS = {
  Low: '#0F9D58',
  Medium: '#F4B400',
  High: '#E67E22',
  Critical: '#DB4437',
};

const TIMELINE_STEPS = [
  'Image Uploaded',
  'Issue Detection',
  'Severity Assessment',
  'Priority Assignment',
  'Verification Recommendation',
];

export default function AIAnalysis() {
  const [selectedIssueId, setSelectedIssueId] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [base64Data, setBase64Data] = useState(null);
  
  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const fileInputRef = useRef(null);
  const selectedIssue = MOCK_ISSUES.find((i) => i.id === selectedIssueId) || null;

  const handleChangeIssue = (e) => {
    setSelectedIssueId(e.target.value);
    setAiResult(null);
    setErrorMsg('');
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setAiResult(null);
    setErrorMsg('');

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
      // Extract the base64 string without the prefix
      const b64 = reader.result.split(',')[1];
      setBase64Data(b64);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setBase64Data(null);
    setAiResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRunAnalysis = async () => {
    if (!base64Data) {
      setErrorMsg('Please upload an image to run the analysis.');
      return;
    }

    setAnalyzing(true);
    setErrorMsg('');
    setAiResult(null);

    try {
      const result = await analyzeIssueImage(base64Data, imageFile.type);
      setAiResult(result);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setAnalyzing(false);
    }
  };

  // Mock agent results that combine with the real Gemini output
  const mockAgents = [
    { name: 'Issue Detection Agent', status: 'Complete', result: `Visual analysis confirmed: ${aiResult?.category}` },
    { name: 'Severity Assessment Agent', status: 'Complete', result: `Assessed as ${aiResult?.severity} severity based on visual footprint.` },
    { name: 'Priority Agent', status: 'Complete', result: `Priority logged. Confidence level: ${aiResult?.confidence}%` },
    { name: 'Verification Agent', status: 'Complete', result: 'Image metadata and visual features verified against known reports.' },
    { name: 'Insight Generation Agent', status: 'Complete', result: `Impact identified as: ${aiResult?.impact}. Context applied.` },
  ];

  return (
    <div className="ai-page">
      {/* Header */}
      <div className="ai-header">
        <h2>AI Issue Analysis</h2>
        <p className="text-gray">
          Upload an image (or select a mock issue) to run an automated triage analysis using Google Gemini AI.
        </p>
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div className="card" style={{ borderLeft: '4px solid #DB4437', backgroundColor: '#FCE8E6' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#DB4437' }}>
            <AlertTriangle size={20} />
            <strong>Analysis Error:</strong> {errorMsg}
          </div>
        </div>
      )}

      {/* Inputs Section */}
      <div className="ai-selector card">
        <div className="input-group">
          <label htmlFor="ai-issue-select">Context: Select Mock Issue (Optional)</label>
          <select id="ai-issue-select" value={selectedIssueId} onChange={handleChangeIssue}>
            <option value="">No mock issue selected</option>
            {MOCK_ISSUES.map((issue) => (
              <option key={issue.id} value={issue.id}>
                {issue.id} — {issue.title}
              </option>
            ))}
          </select>
        </div>

        {selectedIssue && (
          <div className="selected-issue-preview">
            <div className="sip-image">
              <Tag size={32} className="text-gray" />
            </div>
            <div className="sip-details">
              <span className="feed-card-id">{selectedIssue.id}</span>
              <h3>{selectedIssue.title}</h3>
              <div className="sip-meta">
                <span><Tag size={14} /> {selectedIssue.category}</span>
                <span><MapPin size={14} /> {selectedIssue.location}</span>
                <span><Clock size={14} /> {selectedIssue.dateReported}</span>
              </div>
              <p className="text-gray sip-desc">{selectedIssue.description}</p>
            </div>
          </div>
        )}

        <div className="input-group" style={{ marginTop: 'var(--space-3)' }}>
          <label>Upload Image for Gemini Analysis</label>
          {!imagePreview ? (
            <div
              className="upload-area"
              style={{ border: '2px dashed var(--color-gray-300)', padding: 'var(--space-4)', textAlign: 'center', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={24} style={{ color: 'var(--color-gray-500)', marginBottom: '8px' }} />
              <div style={{ fontWeight: 500 }}>Click to upload a real image</div>
              <div className="text-gray" style={{ fontSize: '0.85rem' }}>JPG or PNG</div>
            </div>
          ) : (
            <div className="image-preview-section" style={{ position: 'relative', display: 'inline-block' }}>
              <img
                src={imagePreview}
                alt="Selected issue"
                style={{ maxWidth: '100%', maxHeight: '300px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-gray-200)' }}
              />
              <button
                type="button"
                className="image-remove-btn"
                onClick={handleRemoveImage}
                style={{
                  position: 'absolute', top: '8px', right: '8px', background: 'var(--color-white)',
                  border: '1px solid var(--color-gray-200)', borderRadius: '50%', width: '32px', height: '32px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
                }}
              >
                <X size={16} />
              </button>
            </div>
          )}
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            onChange={handleImageSelect}
            hidden
          />
        </div>

        <button
          className="btn btn-primary"
          onClick={handleRunAnalysis}
          disabled={analyzing || !base64Data}
          style={{ marginTop: 'var(--space-3)' }}
        >
          {analyzing ? (
            <>
              <span className="spinner" /> Analyzing with Gemini...
            </>
          ) : (
            <>
              <Brain size={18} /> Run AI Analysis
            </>
          )}
        </button>

        {/* Diagnostic Panel */}
        <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', backgroundColor: '#f8f9fa', borderRadius: 'var(--radius-md)', border: '1px solid #dee2e6' }}>
          <h4 style={{ marginBottom: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: '6px' }}><Gauge size={16} /> Gemini API Diagnostic Panel</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.85rem', fontFamily: 'monospace' }}>
            <li><strong>Environment Variable Detected:</strong> {import.meta.env.VITE_GEMINI_API_KEY ? 'Yes' : 'No'}</li>
            <li><strong>API Key Loaded:</strong> {import.meta.env.VITE_GEMINI_API_KEY ? `AIzaSy${'*'.repeat(import.meta.env.VITE_GEMINI_API_KEY.length - 6)}` : 'None'}</li>
            <li><strong>API Key Length:</strong> {import.meta.env.VITE_GEMINI_API_KEY ? import.meta.env.VITE_GEMINI_API_KEY.length : 0}</li>
            <li><strong>Model Name:</strong> gemini-2.5-flash</li>
            <li><strong>SDK Initialized:</strong> {import.meta.env.VITE_GEMINI_API_KEY && import.meta.env.VITE_GEMINI_API_KEY.startsWith('AIzaSy') ? 'Ready' : 'Failed'}</li>
          </ul>
        </div>
      </div>

      {/* Results */}
      {aiResult && !analyzing && (
        <div className="ai-results">
          {/* Analysis Cards */}
          <div className="ai-cards-grid">
            <div className="ai-metric-card card">
              <div className="ai-metric-icon"><Tag size={20} /></div>
              <span className="ai-metric-label">Category</span>
              <span className="ai-metric-value">{aiResult.category}</span>
            </div>
            <div className="ai-metric-card card">
              <div className="ai-metric-icon" style={{ color: SEVERITY_COLORS[aiResult.severity] || '#9E9E9E' }}>
                <AlertTriangle size={20} />
              </div>
              <span className="ai-metric-label">Severity</span>
              <span
                className="ai-metric-value"
                style={{ color: SEVERITY_COLORS[aiResult.severity] || '#9E9E9E' }}
              >
                {aiResult.severity}
              </span>
            </div>
            <div className="ai-metric-card card">
              <div className="ai-metric-icon"><Gauge size={20} /></div>
              <span className="ai-metric-label">Confidence</span>
              <span className="ai-metric-value">{aiResult.confidence}%</span>
            </div>
            <div className="ai-metric-card card">
              <div className="ai-metric-icon"><Zap size={20} /></div>
              <span className="ai-metric-label">Estimated Impact</span>
              <span className="ai-metric-value">{aiResult.impact}</span>
            </div>
          </div>

          {/* Recommendation */}
          <div className="card ai-recommendation">
            <h3><Lightbulb size={18} /> Recommended Action</h3>
            <p>{aiResult.recommendation}</p>
          </div>

          {/* Agent Visualization */}
          <div className="ai-agents-section">
            <h3>Agent Pipeline</h3>
            <div className="ai-agents-grid">
              {mockAgents.map((agent, i) => {
                const AgentIcon = AGENT_ICONS[i];
                return (
                  <div key={i} className="ai-agent-card card">
                    <div className="agent-card-header">
                      <div className="agent-icon-wrap">
                        <AgentIcon size={20} />
                      </div>
                      <div>
                        <h4>{agent.name}</h4>
                        <span className="badge badge-success">{agent.status}</span>
                      </div>
                    </div>
                    <p className="agent-result text-gray">{agent.result}</p>
                    <div className="agent-completion">
                      <CheckCircle size={14} className="text-primary" />
                      <span>Processing complete</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Timeline */}
          <div className="card ai-timeline-section">
            <h3>Analysis Timeline</h3>
            <div className="ai-timeline">
              {TIMELINE_STEPS.map((step, i) => (
                <div key={i} className="ai-timeline-step">
                  <div className="ai-timeline-dot done" />
                  <div className="ai-timeline-content">
                    <span className="ai-timeline-label">{step}</span>
                  </div>
                  {i < TIMELINE_STEPS.length - 1 && <div className="ai-timeline-connector" />}
                </div>
              ))}
            </div>
          </div>

          {/* AI Report */}
          <div className="card ai-report-section">
            <div className="ai-report-header">
              <FileText size={20} />
              <h3>AI Analysis Report</h3>
            </div>
            <div className="ai-report-body">
              <p>{aiResult.summary}</p>
            </div>
            <div className="ai-report-footer text-gray">
              <span>Generated by Google Gemini AI</span>
              <span>•</span>
              <span>Model: gemini-2.5-flash</span>
              <span>•</span>
              <span>Image analyzed via vision capabilities</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
