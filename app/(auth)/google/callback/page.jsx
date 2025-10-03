"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

// Example: token storage utility
import { storeTokens } from "@/utils/cookies"; // your util to save tokens (localStorage, cookies, redux, etc.)
import { BASE_API_URL } from "@/utils/static";

export default function GoogleCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const code = searchParams.get("code");

  useEffect(() => {
    if (!code) return;
    console.log("the google code:", code);
    const exchangeCode = async () => {
      try {
        const res = await fetch(`${BASE_API_URL}api/google/exchange/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code }),
        });

        if (!res.ok) throw new Error("Failed to exchange code");

        const data = await res.json();

        console.log("Response data:", data.access);

        // ✅ Save tokens & user
        setTimeout(() => {
          storeTokens(
            data.access,
            data.refresh,
            JSON.stringify(data.user)
          );
          localStorage.setItem("access_token", data.access);
          localStorage.setItem("refresh_token", data.refresh);
          localStorage.setItem("user", JSON.stringify(data.user));
          localStorage.setItem("isLoggedIn", "true");
          router.push("/");
        }, 3000);

        // ✅ Redirect to home
        // router.replace("/");
      } catch (err) {
        console.error("Google OAuth exchange failed:", err);
        router.replace("/login?error=google_oauth_failed");
      }
    };

    exchangeCode();
  }, [code, router]);

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="animate-pulse text-center">
        <h1 className="text-xl font-semibold">Signing you in...</h1>
        <p className="text-gray-500">Please wait a moment.</p>
      </div>
    </div>
  );
}
