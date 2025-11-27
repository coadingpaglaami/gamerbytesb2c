import { getTokens } from '@/utils/cookies';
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

  const [promotionLoading, setPromotionLoading] = useState(false);
  const [promotionsLoading, setPromotionsLoading] = useState(false);
  const [cartBadgeCount ,setCartBadgeCount] = useState(null)

  const [promotionData, setPromotionData] = useState({
    first_title: "START BUYING",
    second_title: "ON GAME BYTE",
    description: "Reach more customers, manage your products easily, and grow your business with powerful tools built for sellers.",
    product_link: "https://www.youtube.com/",
    hero_image_1: "/public/hero-1.png",
  });

  const [promotionsData, setPromotionsData] = useState({
    first_title: "GAMING GEAR",
    second_title: "ADD-ONS",
    description: "Enjoy up to 60% off across all categories.",
    product_link: "https://www.youtube.com/",
    hero_image_1: "/public/hero-1.png",
  });

  async function getPromotionData() {
    setPromotionLoading(true)
    try {
      const res = await fetch(BASE_API_URL + "api/hero-promotion/")
      if (!res.ok) {
        return showMessage("error", "Can't load data promotion data")
      }
      const data = await res.json()

      setPromotionData({
        first_title: data['data'].first_title,
        second_title: data['data'].second_title,
        description: data['data'].description,
        product_link: data['data'].product_link,
        hero_image_1: data['data'].hero_image
      })
    } catch (error) {
      showMessage("error", error.message || "something went wrong")
    }finally{
      setPromotionLoading(false)
    }
  }


const getCartItems = async () => {

      const { access_token } = getTokens();
      const response = await fetch(`${BASE_API_URL}api/cart/`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Can't get cart items");
      }

      const data = await response.json();
      setCartBadgeCount(data.length)
  };


  async function getPromotionsData() {
    setPromotionsLoading(true)
    try {
      const res = await fetch(BASE_API_URL + "api/hero-promotions/")
      if (!res.ok) {
        return showMessage("error", "Can't load data promotion data")
      }
      const data = await res.json()

      setPromotionsData({
        first_title: data['data'].first_title,
        second_title: data['data'].second_title,
        description: data['data'].description,
        product_link: data['data'].product_link,
        hero_image_1: data['data'].hero_image
      })

    } catch (error) {
      showMessage("error", error.message || "something went wrong")
    }finally{
      setPromotionsLoading(false)
    }
  }


  async function updatePromotion() {
    const formData = new FormData()
    formData.append("first_title", promotionData.first_title)
    formData.append("second_title", promotionData.second_title)
    formData.append("description", promotionData.description)
    formData.append("product_link", promotionData.product_link)
   
    if (typeof(promotionData.hero_image_1) !== 'string') {
      formData.append("hero_image", promotionData.hero_image_1)
    }

    try {
      const res = await fetch(BASE_API_URL + "api/hero-promotion/", {
        method: "PATCH",
        headers: {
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


  async function updatePromotions() {
    const formData = new FormData()
    formData.append("first_title", promotionsData.first_title)
    formData.append("second_title", promotionsData.second_title)
    formData.append("description", promotionsData.description)
    formData.append("product_link", promotionsData.product_link)

    if(typeof(promotionsData.hero_image_1) !== 'string'){
      formData.append("hero_image", promotionsData.hero_image_1)
    }
    try {
      const res = await fetch(BASE_API_URL + "api/hero-promotions/", {
        method: "PATCH",
        headers: {
          "Authorization": "Bearer " + getTokens().access_token
        },
        body: formData
      })
      if (!res.ok) {
        return showMessage("error", "Can't load data promotion data")
      }
      const data = res.json()
      getPromotionsData()
    } catch (error) {
      showMessage("error", error.message || "something went wrong")
    }
  }


  

  useEffect(() => {
    getPromotionData()
    getPromotionsData()
    getCartItems()
  }, [])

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
    <UserNotificationContext.Provider value={{ ...state, showMessage, hideMessage, promotionData, setPromotionData, updatePromotion, promotionsData, getCartItems, setPromotionsData, getPromotionsData, updatePromotions, promotionLoading, promotionsLoading, cartBadgeCount, setCartBadgeCount }}>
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