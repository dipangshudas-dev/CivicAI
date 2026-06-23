import { MapPin, CheckCircle, Clock } from 'lucide-react';
import './DashboardHome.css';

export default function DashboardHome() {
  const stats = [
    { label: 'Issues Reported', value: '12', color: 'primary' },
    { label: 'Issues Verified', value: '8', color: 'accent' },
    { label: 'Civic Points', value: '450', color: 'secondary' }
  ];

  const recentActivity = [
    { id: 1, title: 'Pothole on 5th Ave', status: 'Resolved', time: '2 hours ago', icon: CheckCircle, color: 'text-primary' },
    { id: 2, title: 'Streetlight out on Main', status: 'Pending Verification', time: '5 hours ago', icon: Clock, color: 'text-warning' },
    { id: 3, title: 'Water leak near Park', status: 'Assigned to Crew', time: '1 day ago', icon: MapPin, color: 'text-secondary' },
  ];

  return (
    <div className="dashboard-home">
      <div className="welcome-section card">
        <h2>Welcome back, Priya! 👋</h2>
        <p className="text-gray">Here's what's happening in your neighborhood today.</p>
      </div>

      <div className="stats-container">
        {stats.map((stat, i) => (
          <div key={i} className={`stat-card card border-top-${stat.color}`}>
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="card activity-feed">
          <h3>Recent Activity in Your Area</h3>
          <div className="activity-list">
            {recentActivity.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="activity-item">
                  <div className={`activity-icon ${item.color}`}>
                    <Icon size={20} />
                  </div>
                  <div className="activity-details">
                    <h4>{item.title}</h4>
                    <p className="text-gray">{item.time}</p>
                  </div>
                  <div className="activity-status">
                    <span className={`badge ${item.status === 'Resolved' ? 'badge-success' : 'badge-warning'}`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card urgent-action">
          <h3>Urgent Action Needed</h3>
          <div className="action-content">
            <div className="action-image">
              <span className="text-gray">Image Placeholder</span>
            </div>
            <h4>Verify: Illegal Dumping</h4>
            <p className="text-gray text-sm">Reported 15 mins ago • 100m away</p>
            <div className="action-buttons mt-3">
              <button className="btn btn-primary" style={{flex: 1}}>Verify Issue</button>
              <button className="btn btn-outline" style={{flex: 1}}>Skip</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
