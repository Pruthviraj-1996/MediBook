import {
  dashboardStats,
  appointmentTrend,
  appointmentsSeed,
  departmentOccupancy,
  activities,
} from "../data/mockData";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";

export default function Dashboard() {
  const maxCount = Math.max(...appointmentTrend.map((item) => item.count));

  return (
    <>
      <section className="welcome-banner">
        <div>
          <div className="eyebrow">MEDCORE HMS</div>
          <h2>Good evening, Admin</h2>
          <p>Keep your hospital operations moving from one place.</p>
        </div>
        <div className="welcome-illustration">🏥</div>
      </section>

      <section className="stats-grid">
        {dashboardStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="dashboard-two-col">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Today's Appointments</h3>
              <p>Upcoming patient visits</p>
            </div>
            <a className="text-link" href="/appointments">
              View all
            </a>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Department</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointmentsSeed.slice(0, 5).map((item) => (
                  <tr key={item.id}>
                    <td>{item.time}</td>
                    <td className="strong-cell">{item.patient}</td>
                    <td>{item.doctor}</td>
                    <td>{item.department}</td>
                    <td>
                      <StatusBadge value={item.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>7-Day Appointments</h3>
              <p>Daily appointment volume</p>
            </div>
          </div>

          <div className="bar-chart">
            {appointmentTrend.map((item) => (
              <div className="bar-column" key={item.day}>
                <span className="bar-value">{item.count}</span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ height: `${(item.count / maxCount) * 100}%` }}
                  />
                </div>
                <span className="bar-label">{item.day}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dashboard-two-col">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Department Occupancy</h3>
              <p>Current capacity</p>
            </div>
          </div>

          <div className="occupancy-list">
            {departmentOccupancy.map((item) => (
              <div className="occupancy-item" key={item.name}>
                <div className="occupancy-meta">
                  <span>{item.name}</span>
                  <strong>{item.value}%</strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Activity</h3>
              <p>Latest hospital updates</p>
            </div>
          </div>

          <div className="activity-list">
            {activities.map((activity) => (
              <div
                className="activity-item"
                key={`${activity.title}-${activity.time}`}
              >
                <div className="activity-dot" />
                <div>
                  <div className="activity-title">{activity.title}</div>
                  <div className="activity-detail">
                    {activity.detail} • {activity.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="footer-note">
        © 2026 MedCore HMS • Frontend demo with mock data
      </div>
    </>
  );
}
