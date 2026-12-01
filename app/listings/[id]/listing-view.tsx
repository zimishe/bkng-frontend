"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { getListing, type Listing } from "../api";

export default function ListingView() {
  const { id } = useParams<{ id: string }>();
  const [listing, setListing] = useState<Listing | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getListing(id)
      .then(setListing)
      .catch(() => setFailed(true));
  }, [id]);

  return (
    <Container component="main" maxWidth="md" sx={{ py: 4 }}>
      {!failed && !listing && <CircularProgress />}
      {listing && (
        <>
          <Typography variant="h4" component="h1" gutterBottom>
            {listing.title}
          </Typography>
          <Typography variant="h6" gutterBottom>
            {listing.price} {listing.currency}
          </Typography>
          <Typography>{listing.description}</Typography>
        </>
      )}
    </Container>
  );
}
