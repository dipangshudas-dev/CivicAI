import { useState, useMemo } from 'react';
import {
  Search,
  MapPin,
  Clock,
  Tag,
  ShieldCheck,
  CheckCircle,
  Loader,
  X,
  Users,
  Calendar,
  FileText,
  ChevronRight,
} from 'lucide-react';
import './CommunityFeed.css';

// ── Mock Data ──
const MOCK_ISSUES = [
  {
    id: 'CIV-1001',
    title: 'Large pothole causing traffic delays',
    category: 'Pothole',
    location: '5th Ave & Market St, Ward 12',
    dateReported: 'Jun 21, 2026',
    status: 'Pending Verification',
    description:
      'A deep pothole approximately 30cm wide has formed near the bus stop on 5th Avenue. Multiple commuters have reported vehicle damage. The pothole spans the width of the left lane and fills with water during rain, making it difficult to judge depth.',
    verifications: 2,
    image: null,
    reporter: 'Priya Sharma',
    timeline: [
      { label: 'Report Submitted', date: 'Jun 21, 2026 — 8:14 AM', done: true },
      { label: 'Community Verification', date: 'Jun 21, 2026 — 9:30 AM', done: true },
      { label: 'Assigned to Team', date: '', done: false },
      { label: 'Resolution Completed', date: '', done: false },
    ],
  },
  {
    id: 'CIV-1002',
    title: 'Overflowing garbage bin at Park entrance',
    category: 'Garbage',
    location: 'Central Park West Gate, Ward 7',
    dateReported: 'Jun 20, 2026',
    status: 'In Progress',
    description:
      'The large public waste bin at the west entrance of Central Park has been overflowing for three days. Waste has spilled onto the sidewalk and is attracting rodents. The area smells strongly and pedestrians are crossing the road to avoid it.',
    verifications: 5,
    image: null,
    reporter: 'Marcus Chen',
    timeline: [
      { label: 'Report Submitted', date: 'Jun 20, 2026 — 7:45 AM', done: true },
      { label: 'Community Verification', date: 'Jun 20, 2026 — 10:12 AM', done: true },
      { label: 'Assigned to Team', date: 'Jun 20, 2026 — 2:00 PM', done: true },
      { label: 'Resolution Completed', date: '', done: false },
    ],
  },
  {
    id: 'CIV-1003',
    title: 'Broken streetlight on Pine Avenue',
    category: 'Streetlight',
    location: 'Pine Ave near School Zone, Ward 3',
    dateReported: 'Jun 19, 2026',
    status: 'Resolved',
    description:
      'The streetlight pole outside Lincoln Elementary has been dark for over a week. Parents have raised safety concerns for children waiting at the nearby bus stop after sunset. The light fixture appears to have a cracked cover with exposed wiring.',
    verifications: 8,
    image: null,
    reporter: 'Anita Gupta',
    timeline: [
      { label: 'Report Submitted', date: 'Jun 19, 2026 — 6:30 PM', done: true },
      { label: 'Community Verification', date: 'Jun 19, 2026 — 7:15 PM', done: true },
      { label: 'Assigned to Team', date: 'Jun 20, 2026 — 9:00 AM', done: true },
      { label: 'Resolution Completed', date: 'Jun 22, 2026 — 11:40 AM', done: true },
    ],
  },
  {
    id: 'CIV-1004',
    title: 'Water leakage from underground pipe',
    category: 'Water Leakage',
    location: 'Broad St & 3rd Cross, Ward 5',
    dateReported: 'Jun 22, 2026',
    status: 'Pending Verification',
    description:
      'Continuous water seepage from beneath the road surface on Broad Street. The leak has been active since yesterday morning and has started eroding the asphalt. A small sinkhole is beginning to form near the drainage grate.',
    verifications: 1,
    image: null,
    reporter: 'Rajesh Patil',
    timeline: [
      { label: 'Report Submitted', date: 'Jun 22, 2026 — 11:00 AM', done: true },
      { label: 'Community Verification', date: '', done: false },
      { label: 'Assigned to Team', date: '', done: false },
      { label: 'Resolution Completed', date: '', done: false },
    ],
  },
  {
    id: 'CIV-1005',
    title: 'Road surface cracking on Highway 4 exit ramp',
    category: 'Road Damage',
    location: 'Highway 4 Exit Ramp B, Ward 14',
    dateReported: 'Jun 18, 2026',
    status: 'In Progress',
    description:
      'Significant longitudinal cracking has appeared on the exit ramp from Highway 4. The cracks extend roughly 40 meters and are widening. Heavy vehicles are causing fragments to dislodge. Temporary cones have been placed by commuters but no official response yet.',
    verifications: 12,
    image: null,
    reporter: 'Vikram Singh',
    timeline: [
      { label: 'Report Submitted', date: 'Jun 18, 2026 — 3:20 PM', done: true },
      { label: 'Community Verification', date: 'Jun 18, 2026 — 4:00 PM', done: true },
      { label: 'Assigned to Team', date: 'Jun 19, 2026 — 10:30 AM', done: true },
      { label: 'Resolution Completed', date: '', done: false },
    ],
  },
  {
    id: 'CIV-1006',
    title: 'Illegal construction debris dumped on sidewalk',
    category: 'Garbage',
    location: 'Elm Street, Ward 9',
    dateReported: 'Jun 22, 2026',
    status: 'Pending Verification',
    description:
      'A pile of broken concrete, rebar, and construction waste has been dumped on the public sidewalk near 42 Elm Street. The debris blocks wheelchair access and forces pedestrians onto the road. It appeared overnight and there is no visible permit.',
    verifications: 0,
    image: null,
    reporter: 'Fatima Al-Rashid',
    timeline: [
      { label: 'Report Submitted', date: 'Jun 22, 2026 — 7:00 AM', done: true },
      { label: 'Community Verification', date: '', done: false },
      { label: 'Assigned to Team', date: '', done: false },
      { label: 'Resolution Completed', date: '', done: false },
    ],
  },
];

const STATUS_FILTERS = ['All', 'Pending Verification', 'In Progress', 'Resolved'];

function getStatusBadgeClass(status) {
  switch (status) {
    case 'Resolved':
      return 'badge-success';
    case 'In Progress':
      return 'badge-info';
    case 'Pending Verification':
    default:
      return 'badge-warning';
  }
}

function getStatusIcon(status) {
  switch (status) {
    case 'Resolved':
      return CheckCircle;
    case 'In Progress':
      return Loader;
    case 'Pending Verification':
    default:
      return Clock;
  }
}

// Category color map for the image placeholder
const CATEGORY_COLORS = {
  Pothole: '#DB4437',
  Garbage: '#F4B400',
  'Water Leakage': '#4285F4',
  Streetlight: '#FF9800',
  'Road Damage': '#795548',
  Other: '#9E9E9E',
};

export default function CommunityFeed() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [verifiedMap, setVerifiedMap] = useState({});
  const [verificationCounts, setVerificationCounts] = useState(() => {
    const map = {};
    MOCK_ISSUES.forEach((issue) => {
      map[issue.id] = issue.verifications;
    });
    return map;
  });
  const [selectedIssue, setSelectedIssue] = useState(null);

  // Filter + Search
  const filteredIssues = useMemo(() => {
    let results = MOCK_ISSUES;

    // Status filter
    if (activeFilter !== 'All') {
      results = results.filter((issue) => issue.status === activeFilter);
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (issue) =>
          issue.id.toLowerCase().includes(q) ||
          issue.category.toLowerCase().includes(q) ||
          issue.location.toLowerCase().includes(q)
      );
    }

    return results;
  }, [searchQuery, activeFilter]);

  const handleVerify = (issueId) => {
    if (verifiedMap[issueId]) return;
    setVerifiedMap((prev) => ({ ...prev, [issueId]: true }));
    setVerificationCounts((prev) => ({
      ...prev,
      [issueId]: (prev[issueId] || 0) + 1,
    }));
  };

  const openModal = (issue) => setSelectedIssue(issue);
  const closeModal = () => setSelectedIssue(null);

  return (
    <div className="feed-page">
      {/* Header */}
      <div className="feed-header">
        <h2>Community Feed</h2>
        <p className="text-gray">
          View and verify infrastructure issues reported in your area.
        </p>
      </div>

      {/* Search + Filters */}
      <div className="feed-controls">
        <div className="feed-search">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search by ID, category, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search issues"
          />
        </div>

        <div className="feed-filters" role="tablist" aria-label="Filter issues by status">
          {STATUS_FILTERS.map((filter) => (
            <button
              key={filter}
              role="tab"
              aria-selected={activeFilter === filter}
              className={`filter-tab ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Issue Cards Grid */}
      {filteredIssues.length === 0 ? (
        <div className="feed-empty card">
          <p className="text-gray">No issues match your current search or filter.</p>
        </div>
      ) : (
        <div className="feed-grid">
          {filteredIssues.map((issue) => {
            const StatusIcon = getStatusIcon(issue.status);
            const isVerified = verifiedMap[issue.id];
            const count = verificationCounts[issue.id] || 0;
            const categoryColor = CATEGORY_COLORS[issue.category] || '#9E9E9E';

            return (
              <div key={issue.id} className="feed-card card">
                {/* Image area */}
                <div
                  className="feed-card-image"
                  style={{ backgroundColor: categoryColor + '18' }}
                  onClick={() => openModal(issue)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View details for ${issue.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') openModal(issue);
                  }}
                >
                  <Tag size={32} style={{ color: categoryColor }} />
                  <span className="feed-card-category-label" style={{ color: categoryColor }}>
                    {issue.category}
                  </span>
                </div>

                {/* Card Body */}
                <div className="feed-card-body">
                  <div className="feed-card-top">
                    <span className="feed-card-id">{issue.id}</span>
                    <span className={`badge ${getStatusBadgeClass(issue.status)}`}>
                      <StatusIcon size={12} />
                      {issue.status}
                    </span>
                  </div>

                  <h3
                    className="feed-card-title"
                    onClick={() => openModal(issue)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') openModal(issue);
                    }}
                  >
                    {issue.title}
                  </h3>

                  <p className="feed-card-desc text-gray">{issue.description.substring(0, 100)}...</p>

                  <div className="feed-card-meta">
                    <span>
                      <MapPin size={14} /> {issue.location}
                    </span>
                    <span>
                      <Calendar size={14} /> {issue.dateReported}
                    </span>
                  </div>

                  {/* Footer: Verification */}
                  <div className="feed-card-footer">
                    <div className="verification-count">
                      <Users size={16} />
                      <span>{count} verification{count !== 1 ? 's' : ''}</span>
                    </div>

                    {issue.status === 'Resolved' ? (
                      <span className="verified-label resolved-label">
                        <CheckCircle size={14} /> Resolved
                      </span>
                    ) : isVerified ? (
                      <span className="verified-label">
                        <ShieldCheck size={14} /> Verified
                      </span>
                    ) : (
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => handleVerify(issue.id)}
                      >
                        <ShieldCheck size={14} /> Verify
                      </button>
                    )}
                  </div>
                </div>

                {/* Open detail arrow */}
                <button
                  className="feed-card-open"
                  onClick={() => openModal(issue)}
                  aria-label={`Open details for ${issue.id}`}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Detail Modal ── */}
      {selectedIssue && (
        <div className="modal-overlay" onClick={closeModal} role="dialog" aria-modal="true">
          <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal} aria-label="Close modal">
              <X size={20} />
            </button>

            {/* Modal Image */}
            <div
              className="modal-image"
              style={{
                backgroundColor:
                  (CATEGORY_COLORS[selectedIssue.category] || '#9E9E9E') + '18',
              }}
            >
              <Tag
                size={48}
                style={{ color: CATEGORY_COLORS[selectedIssue.category] || '#9E9E9E' }}
              />
            </div>

            {/* Modal Body */}
            <div className="modal-body">
              <div className="modal-top-row">
                <span className="feed-card-id">{selectedIssue.id}</span>
                <span className={`badge ${getStatusBadgeClass(selectedIssue.status)}`}>
                  {selectedIssue.status}
                </span>
              </div>

              <h2>{selectedIssue.title}</h2>

              <div className="modal-meta">
                <span>
                  <Tag size={14} /> {selectedIssue.category}
                </span>
                <span>
                  <MapPin size={14} /> {selectedIssue.location}
                </span>
                <span>
                  <Calendar size={14} /> {selectedIssue.dateReported}
                </span>
                <span>
                  <Users size={14} /> {verificationCounts[selectedIssue.id] || 0} verifications
                </span>
              </div>

              <div className="modal-description">
                <FileText size={16} className="text-gray" />
                <p>{selectedIssue.description}</p>
              </div>

              {/* Timeline */}
              <div className="modal-timeline">
                <h3>Resolution Timeline</h3>
                <ul className="timeline-list">
                  {selectedIssue.timeline.map((step, i) => (
                    <li key={i} className={`timeline-step ${step.done ? 'done' : ''}`}>
                      <div className="timeline-dot" />
                      <div className="timeline-info">
                        <span className="timeline-label">{step.label}</span>
                        {step.date && (
                          <span className="timeline-date text-gray">{step.date}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
