"use client";

import { ThemeProvider } from "@/components/User/Layout/ThemeProvider";
import { UserToast } from "@/components/UserToast";
import { UserNotificationProvider } from "@/context/UserNotificationContext";
import { clearTokens, getTokens } from "@/utils/cookies";
import { BASE_API_URL } from "@/utils/static";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

export default function Layout({ children }) {
  const router = useRouter();

  const handleLogout = () => {
    try {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user");
      localStorage.removeItem("isLoggedIn");
      clearTokens();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const checkAccess = async () => {
    const tokens = getTokens();
    if (!tokens?.access_token) {
      handleLogout();
      return;
    }

    try {
      const res = await fetch(`${BASE_API_URL}api/check/token/`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${tokens.access_token}`,
        },
      });

      // 👇 Logout if response is not 200 OK
      if (!res.ok) {
        handleLogout();
        router.push("/");
      }
    } catch (error) {
      console.error("Token validation error:", error);
      handleLogout();
    }
  };

  useEffect(() => {
    checkAccess();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
            <UserToast />
            {children}
          </ThemeProvider>
        </UserNotificationProvider>
      </body>
    </html>
  );
}
