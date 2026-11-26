"use client";

import {
  Alert,
  Box,
  Button,
  Link,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type SubmitEvent } from "react";

type AuthFormProps = {
  mode: "login" | "signup";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isSubmittingRef = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const isLogin = mode === "login";

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmittingRef.current) {
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const payload: Record<string, string> = {
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    };

    if (!isLogin) {
      payload.firstName = String(formData.get("firstName") ?? "");
      payload.lastName = String(formData.get("lastName") ?? "");
    }

    try {
      const response = await fetch(
        `http://localhost:3000/auth/${mode === "login" ? "login" : "signup"}`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        setError("Unable to submit. Check your details and try again.");
        return;
      }

      router.push(isLogin ? "/" : "/login");
    } catch {
      setError("Unable to connect to the server. Please try again.");
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "grey.50",
        px: 2,
        py: 4,
      }}
    >
      <Paper
        component="section"
        elevation={1}
        sx={{ width: "100%", maxWidth: 384, p: 4 }}
      >
        <Typography component="h1" variant="h5" sx={{ mb: 3 }}>
          {isLogin ? "Login" : "Sign up"}
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            {!isLogin && (
              <>
                <TextField
                  autoComplete="given-name"
                  fullWidth
                  id="firstName"
                  label="First name"
                  name="firstName"
                  required
                />
                <TextField
                  autoComplete="family-name"
                  fullWidth
                  id="lastName"
                  label="Last name"
                  name="lastName"
                  required
                />
              </>
            )}
            <TextField
              autoComplete="email"
              fullWidth
              id="email"
              label="Email"
              name="email"
              required
              type="email"
            />
            <TextField
              autoComplete={isLogin ? "current-password" : "new-password"}
              fullWidth
              id="password"
              label="Password"
              name="password"
              required
              type="password"
            />
            {error && <Alert severity="error">{error}</Alert>}
            <Button
              disabled={isSubmitting}
              fullWidth
              type="submit"
              variant="contained"
            >
              {isSubmitting ? "Submitting…" : "Submit"}
            </Button>
          </Stack>
        </Box>
        <Typography color="text.secondary" variant="body2" sx={{ mt: 2.5 }}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <Link component={NextLink} href={isLogin ? "/signup" : "/login"}>
            {isLogin ? "Sign up" : "Login"}
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
