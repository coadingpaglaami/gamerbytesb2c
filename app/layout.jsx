"use client";

import GlobalSchema from "@/components/schema/GlobalSchema";
import { ThemeProvider } from "@/components/User/Layout/ThemeProvider";
import { UserToast } from "@/components/UserToast";
import { UserNotificationProvider, useUserNotification } from "@/context/UserNotificationContext";
import { clearTokens, getTokens, storeTokens } from "@/utils/cookies";
import { BASE_API_URL } from "@/utils/static";
import { useRouter, usePathname } from "next/navigation";
import React, { useCallback, useRef, useEffect } from "react";

export default function Layout({ children }) {
  const router = useRouter();
  const pathname = usePathname(); // Get current route
  const isRefreshing = useRef(false);
  const refreshPromise = useRef(null);
  const intervalRef = useRef(null);
  const isInitialRefresh = useRef(true);
  const previousPathname = useRef(pathname); // Track previous route

  const handleLogout = useCallback(() => {
    try {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("token_expiry");
      clearTokens();
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  }, [router]);

  const refreshAccessToken = useCallback(async () => {
    if (isRefreshing.current) {
      return refreshPromise.current;
    }

    isRefreshing.current = true;
    const tokens = getTokens();

    if (!tokens?.refresh_token) {
      handleLogout();
      return null;
    }

    refreshPromise.current = new Promise(async (resolve) => {
      try {
        const refreshTokenRes = await fetch(`${BASE_API_URL}api/refresh/token/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            refresh: tokens.refresh_token
          }),
        });

        if (!refreshTokenRes.ok) {
          throw new Error('Refresh token failed');
        }

        const data = await refreshTokenRes.json();

        // Store new tokens
        storeTokens(
          data.tokens.access,
          data.tokens.refresh,
          JSON.stringify(data.user)
        );
        
        localStorage.setItem("access_token", data.tokens.access);
        localStorage.setItem("refresh_token", data.tokens.refresh);
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("isLoggedIn", "true");

        console.log('✅ Token refreshed successfully');

        // Only reload on the first refresh (initial page load when token was invalid)
        if (isInitialRefresh.current) {
          console.log('🔄 First token refresh - reloading page');
          window.location.reload();
        } else {
          console.log('✅ Subsequent token refresh - no reload needed');
        }

        resolve(true);
      } catch (error) {
        console.error("❌ Token refresh error:", error);
        handleLogout();
        resolve(false);
      } finally {
        isRefreshing.current = false;
        refreshPromise.current = null;
      }
    });

    return refreshPromise.current;
  }, [handleLogout]);

  const silentAuthCheckAndRefresh = useCallback(async () => {
    try {
      const tokens = getTokens();

      // If no tokens, user is logged out - do nothing
      if (!tokens?.access_token || !tokens?.refresh_token) {
        return;
      }

      // Make a dummy API call to check auth status
      const response = await fetch(`${BASE_API_URL}api/check/token/`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${tokens.access_token}`,
        },
      });

      if (!response.ok) {
        if (response.status === 401 || response.status == 400) {
          console.log('🔄 Token expired, attempting silent refresh...');
          const refreshed = await refreshAccessToken();
          
          if (!refreshed) {
            console.log('❌ Silent refresh failed');
            // Logout will be handled in refreshAccessToken
          } else {
            console.log('✅ Token refreshed silently');
          }
        } else {
          // For other errors, logout immediately
          handleLogout();
        }
        return;
      }

      // Token is still valid - mark that initial check passed, no reload needed for future refreshes
      console.log('✅ Token is valid - initial check passed');
      isInitialRefresh.current = false; // Update the ref

    } catch (error) {
      console.error('🔇 Silent auth check error:', error);
      // Don't show errors to user for background checks
    }
  }, [refreshAccessToken, handleLogout]);

  // Set up interval for periodic silent auth checks
  useEffect(() => {
    // Initial check
    silentAuthCheckAndRefresh();

    // Set up interval for checking every 3 seconds
    intervalRef.current = setInterval(() => {
      silentAuthCheckAndRefresh();
    }, 10000); 

    // Cleanup function to clear interval on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [silentAuthCheckAndRefresh]);

  // Check on route changes
  useEffect(() => {
    // Only check if the route actually changed
    if (pathname !== previousPathname.current) {
      console.log('🔄 Route changed to:', pathname, '- checking token...');
      silentAuthCheckAndRefresh();
      previousPathname.current = pathname; // Update previous pathname
      isInitialRefresh.current = true
    }
  }, [pathname, silentAuthCheckAndRefresh]);

  // Also check when user returns to the tab
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        console.log('👀 Tab became visible - checking token...');
        silentAuthCheckAndRefresh();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [silentAuthCheckAndRefresh]);

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <UserNotificationProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            forcedTheme="dark"
            enableSystem={false}
            disableTransitionOnChange={false}
          >
            <GlobalSchema />
            {children}
            <UserToast />
          </ThemeProvider>
        </UserNotificationProvider>
      </body>
    </html>
  );
}