import React from 'react';

interface AlertNotificationProps {
  alerts: Array<{
    id: string;
    title: string;
    description: string;
    severity: 'info' | 'warning' | 'error';
  }>;
}

const AlertNotification: React.FC<AlertNotificationProps> = ({ alerts }) => {
  return (
    <div className="alert-notification">
      {alerts.length > 0 ? (
        alerts.map(alert => (
          <div key={alert.id} className={`alert alert-${alert.severity}`}>
            <h4>{alert.title}</h4>
            <p>{alert.description}</p>
          </div>
        ))
      ) : (
        <p>No alerts at this time.</p>
      )}
    </div>
  );
};

export default AlertNotification;