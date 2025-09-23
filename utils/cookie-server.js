// utils/ssrAuth.js
import { cookies } from 'next/headers'
import { jwtDecode } from 'jwt-decode'

async function isTokenValid(token) {
    try {
        const decoded = await jwtDecode(token)
        return !!decoded.user_id
    } catch (err) {
        return false
    }
}

export async function getUserData(token) {
    try {
        const decoded = await jwtDecode(token)
        return decoded
    } catch (err) {
        return null
    }
}

export async function checkAuth() {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('access_token')?.value
    const refreshToken = cookieStore.get('refresh_token')?.value

    // ✅ Check both presence and validity of tokens
    if (!accessToken && !refreshToken) return false

    const isAccessValid = isTokenValid(accessToken)
    const isRefreshValid = isTokenValid(refreshToken)

    return isAccessValid || isRefreshValid
}

export async function checkAuthAdmin() {
    const cookieStore = await cookies()
    const accessToken = cookieStore.get('access_token')?.value
    const refreshToken = cookieStore.get('refresh_token')?.value
    const userData = cookieStore.get('user')?.value && JSON.parse(cookieStore.get('user')?.value)

    // ✅ Check both presence and validity of tokens
    if (!accessToken && !refreshToken) return false

    const isAccessValid = isTokenValid(accessToken)
    const isRefreshValid = isTokenValid(refreshToken)


    if (userData?.role != 'admin') return false

    return isAccessValid || isRefreshValid
}

export async function getUserTokens() {
    const cookieStore = await cookies()

    return {
        access_token: cookieStore.get('access_token')?.value || null,
        refresh_token: cookieStore.get('refresh_token')?.value || null
    }
}
