import React, { useEffect, useState } from "react";
import { FaBell, FaCalendarAlt, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import NotificationService from "../../services/NotificationService";

function Notification() {

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {

    // Mark all notifications as read
    await NotificationService.markAllAsRead();

    // Tell the Header to refresh the unread count
    window.dispatchEvent(new Event("notificationUpdated"));

    // Load notifications
    let data = await NotificationService.GetNotifications();

    setNotifications(data);

}

  return (
    <div className="container mt-5">

      <h2 className="mb-4 text-success">
        <FaBell /> Notifications
      </h2>

      {
        notifications.length > 0 ?

          notifications.map((item) => (

            <div
              key={item.id}
              className="card shadow-sm border-0 mb-3"
            >

              <div className="card-body">

                <div className="d-flex justify-content-between">

                  <h5 className="mb-2">

                    {
                      item.type === "Interview" ?

                        <>
                          <FaCheckCircle className="text-success me-2" />
                          {item.title}
                        </>

                        :

                        <>
                          <FaTimesCircle className="text-danger me-2" />
                          {item.title}
                        </>
                    }

                  </h5>

                </div>

                <p className="mb-2">
                  {item.message}
                </p>

                <small className="text-muted">

                  <FaCalendarAlt className="me-1" />

                  {
                    item.createdAt?.seconds
                      ? new Date(item.createdAt.seconds * 1000).toLocaleString()
                      : ""
                  }

                </small>

              </div>

            </div>

          ))

          :

          <div className="alert alert-info text-center">

            <h5>No Notifications Yet</h5>

            <p>
              Your interview and application updates will appear here.
            </p>

          </div>

      }

    </div>
  );
}

export default Notification;