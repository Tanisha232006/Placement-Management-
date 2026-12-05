import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBell, FaCalendarAlt, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import NotificationService from "../../services/NotificationService";

function Notification() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadNotifications = async () => {
    setLoading(true);
    await NotificationService.markAllAsRead();
    window.dispatchEvent(new Event("notificationUpdated"));
    let data = await NotificationService.GetNotifications();
    setNotifications(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  return (
    <>
      <section
        className="section-hero overlay inner-page bg-image"
        style={{ backgroundImage: 'url("/images/hero_1.jpg")' }}
        id="home-section"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <h1 className="text-white font-weight-bold">Notifications</h1>
              <div className="custom-breadcrumbs">
                <Link to="/">Home</Link> <span className="mx-2 slash">/</span>
                <span className="text-white">
                  <strong>Notifications</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container my-5">
        <h2 className="mb-4 text-primary">
          <FaBell className="mr-2" /> Notifications
        </h2>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" />
          </div>
        ) : notifications.length > 0 ? (
          notifications.map((item) => (
            <div key={item.id} className="card shadow-sm border-0 mb-3">
              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <h5 className="mb-2">
                    {item.type === "Interview" ? (
                      <>
                        <FaCheckCircle className="text-success mr-2" />
                        {item.title}
                      </>
                    ) : (
                      <>
                        <FaTimesCircle className="text-danger mr-2" />
                        {item.title}
                      </>
                    )}
                  </h5>
                </div>

                <p className="mb-2">{item.message}</p>

                <small className="text-muted">
                  <FaCalendarAlt className="mr-1" />
                  {item.createdAt?.seconds
                    ? new Date(item.createdAt.seconds * 1000).toLocaleString()
                    : ""}
                </small>
              </div>
            </div>
          ))
        ) : (
          <div className="alert alert-info text-center">
            <h5>No Notifications Yet</h5>
            <p className="mb-0">
              Your interview, application, and result updates will appear here.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

export default Notification;
