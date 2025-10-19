// utils/auth.js
import { useUserNotification } from '@/context/UserNotificationContext';
import Cookies from 'js-cookie'

export const storeTokens = (access_token, refresh_token, user, remember = true) => {
    const options = remember ? { expires: 7 } : undefined;

    // Remove old cookies before setting the new ones
    Cookies.remove('access_token');
    Cookies.remove('refresh_token');

    // Now set the new cookies
    Cookies.set('access_token', access_token, options);
    Cookies.set('refresh_token', refresh_token, options);
    Cookies.set('user', user)
}

export const getTokens = () => {
    return {
        access_token: Cookies.get('access_token'),
        refresh_token: Cookies.get('refresh_token'),

    }
}


export const getUser = () => {
    return {
        user: Cookies.get("user")
    }
}

export const getUserData = () => {
    try {
        
        const user = JSON.parse(localStorage.getItem("user"))
        return user
    } catch (error) {
        return null
    }
}

export const clearTokens = () => {
    Cookies.remove('access_token')
    Cookies.remove('refresh_token')
    Cookies.remove('user')
    Cookies.remove("isLoggedIn")

    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")
    localStorage.removeItem("user")
    localStorage.removeItem("isLoggedIn")
    window.location.reload()
}


// Function to decode JWT and return payload
export const decodeJWT = (token) => {
    if (!token) return null;

    try {
        // JWT is divided into 3 parts: header, payload, signature
        const base64Url = token.split('.')[1];

        // Replace characters that are not valid in base64url
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

        // Decode base64 string
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );

        return JSON.parse(jsonPayload);
    } catch (error) {
        console.error('Failed to decode JWT:', error);
        return null;
    }
}

// Example usage:
export const getTokenData = () => {
    const { access_token } = getTokens();
    console.log(decodeJWT(access_token))
    return decodeJWT(access_token);
}