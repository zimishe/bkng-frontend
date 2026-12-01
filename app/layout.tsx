import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import CssBaseline from "@mui/material/CssBaseline";
import NotificationProvider from "./notifications";

export const metadata: Metadata = {
  title: "Backend Test Frontend",
  description: "A simple frontend for testing the local backend.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <CssBaseline />
          {children}
          <NotificationProvider />
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
