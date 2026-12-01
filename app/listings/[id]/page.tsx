import { Suspense } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import ListingView from "./listing-view";

export default function ListingPage() {
  return (
    <Suspense fallback={<CircularProgress />}>
      <ListingView />
    </Suspense>
  );
}
