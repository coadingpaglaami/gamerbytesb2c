import { BASE_API_URL } from '@/utils/static';
import React, { createContext, useContext, useEffect, useReducer, useState } from 'react';

// Create context
const UserNotificationContext = createContext();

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
export const UserNotificationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(notificationReducer, initialState);

  const [promotionData, setPromotionData] = useState({
    first_title: "",
    second_title: "",
    third_title: "",
    description: "",
    product_link: "",
    hero_image_1: "",
    hero_image_2: ""
  });

  async function getPromotionData() {
    try {
      const res = await fetch(BASE_API_URL + "api/get-promotion/")
      if (!res.ok) {
        return showMessage("error", "Can't load data promotion data")
      }
      const data = await res.json()

      console.log(data)
      setPromotionData(data)
    } catch (error) {
      showMessage("error", error.message || "something went wrong")
    }
  }


  async function updatePromotion() {
    const formData = new FormData()
    formData.append("first_title", promotionData.first_title)
    formData.append("second_title", promotionData.second_title)
    formData.append("third_title", promotionData.third_title)
    formData.append("description", promotionData.description)
    formData.append("product_link", promotionData.product_link)
    formData.append("hero_image_1_upload", promotionData.hero_image_1)

    try {
      const res = await fetch(BASE_API_URL + "api/promotions/", {
        method: "PATCH",
        headers:{
          "Authorization": "Bearer " + getTokens().access_token
        },
        body: formData
      })
      if (!res.ok) {
        return showMessage("error", "Can't load data promotion data")
      }
      const data = res.json()
      getPromotionData()
    } catch (error) {
      showMessage("error", error.message || "something went wrong")
    }
  }


  async function updatePromotionWhoWeAreImage() {
    const formData = new FormData()
    formData.append("hero_image_2_upload", promotionData.hero_image_2)

    try {
      const res = await fetch(BASE_API_URL + "api/promotions/", {
        method: "PATCH",
        headers:{
          "Authorization": "Bearer " + getTokens().access_token
        },
        body: formData
      })
      if (!res.ok) {
        return showMessage("error", "Can't load data promotion data")
      }
      const data = res.json()
      // getPromotionData()
    } catch (error) {
      showMessage("error", error.message || "something went wrong")
    }
  }

  // useEffect(() => {
  //   getPromotionData()
  // }, [])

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
    <UserNotificationContext.Provider value={{ ...state, showMessage, hideMessage,  promotionData, setPromotionData, updatePromotion, updatePromotionWhoWeAreImage }}>
      {children}
    </UserNotificationContext.Provider>
  );
};

// Custom hook
export const useUserNotification = () => {
  const context = useContext(UserNotificationContext);
  if (!context) {
    throw new Error('useUserNotification must be used within a UserNotificationProvider');
  }
  return context;
};