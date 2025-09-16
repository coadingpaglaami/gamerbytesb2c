import React, { createContext, useContext, useReducer } from 'react';

// Create context
const AdminNotificationContext = createContext();

// Initial state
const initialState = {
  message: null,
  type: null,
  visible: false
};

// Action types
const actionTypes = {
  SHOW_MESSAGE: 'SHOW_MESSAGE',
  HIDE_MESSAGE: 'HIDE_MESSAGE'
};

// Reducer
const notificationReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.SHOW_MESSAGE:
      return {
        message: action.payload.message,
        type: action.payload.type,
        visible: true
      };
    case actionTypes.HIDE_MESSAGE:
      return {
        ...state,
        visible: false
      };
    default:
      return state;
  }
};

// Provider component
export const AdminNotificationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(notificationReducer, initialState);

  const showMessage = (type, message) => {
    dispatch({
      type: actionTypes.SHOW_MESSAGE,
      payload: { type, message }
    });

    // Auto hide after 5 seconds
    setTimeout(() => {
      hideMessage();
    }, 5000);
  };

  const hideMessage = () => {
    dispatch({ type: actionTypes.HIDE_MESSAGE });
  };

  return (
    <AdminNotificationContext.Provider value={{ ...state, showMessage, hideMessage }}>
      {children}
    </AdminNotificationContext.Provider>
  );
};

// Custom hook
export const useAdminNotification = () => {
  const context = useContext(AdminNotificationContext);
  if (!context) {
    throw new Error('useAdminNotification must be used within a AdminNotificationProvider');
  }
  return context;
};