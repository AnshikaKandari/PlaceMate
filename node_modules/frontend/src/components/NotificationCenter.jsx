import React, { useState, useEffect } from 'react';
import { Bell, X, CheckCircle, Calendar } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const NotificationCenter = () => {
  const [notifications, setNotifications] = useState([]);
  const [events, setEvents] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showEvents, setShowEvents] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.id) {
      fetchNotifications();
      fetchEvents();
      // Refresh every 30 seconds
      const interval = setInterval(() => {
        fetchNotifications();
        fetchEvents();
      }, 30000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/opportunities/notifications/${user.id}`);
      setNotifications(response.data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/opportunities/events/${user.id}`);
      setEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await axios.put(`http://localhost:5000/api/opportunities/notifications/${notificationId}/read`);
      fetchNotifications();
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="relative">
      {/* Notification Bell */}
      <button
        onClick={() => {
          setShowNotifications(!showNotifications);
          setShowEvents(false);
        }}
        className="relative p-2 text-gray-600 hover:text-blue-600 transition"
      >
        <Bell className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Events Button */}
      <button
        onClick={() => {
          setShowEvents(!showEvents);
          setShowNotifications(false);
        }}
        className="relative p-2 text-gray-600 hover:text-blue-600 transition ml-2"
      >
        <Calendar className="w-6 h-6" />
        {events.filter(e => e.status === 'pending').length > 0 && (
          <span className="absolute top-0 right-0 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {events.filter(e => e.status === 'pending').length}
          </span>
        )}
      </button>

      {/* Notifications Dropdown */}
      {showNotifications && (
        <div className="absolute right-0 top-12 w-96 bg-white rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
          <div className="p-4 border-b flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Notifications</h3>
            <button onClick={() => setShowNotifications(false)}>
              <X className="w-4 h-4" />
            </button>
          </div>
          
          {notifications.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              No notifications yet
            </div>
          ) : (
            <div>
              {notifications.map((notification) => (
                <div
                  key={notification._id}
                  className={`p-4 border-b hover:bg-gray-50 cursor-pointer transition ${
                    !notification.read ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => markAsRead(notification._id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">{notification.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                      <p className="text-xs text-gray-400 mt-2">
                        {new Date(notification.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    {!notification.read && (
                      <div className="w-2 h-2 bg-blue-600 rounded-full ml-2 mt-1"></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Events Dropdown */}
      {showEvents && (
        <div className="absolute right-0 top-12 w-96 bg-white rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
          <div className="p-4 border-b flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Calendar Events</h3>
            <button onClick={() => setShowEvents(false)}>
              <X className="w-4 h-4" />
            </button>
          </div>
          
          {events.filter(e => e.status === 'pending').length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              No upcoming events
            </div>
          ) : (
            <div>
              {events
                .filter(e => e.status === 'pending')
                .sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate))
                .map((event) => (
                  <div key={event._id} className="p-4 border-b hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-blue-600" />
                          {event.title}
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">{event.company}</p>
                        <p className="text-xs text-gray-400 mt-2">
                          📅 {new Date(event.eventDate).toLocaleDateString()}
                        </p>
                        {event.reminder && (
                          <p className="text-xs text-green-600 mt-1">
                            🔔 Reminder set for {new Date(event.reminderDate).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationCenter;
