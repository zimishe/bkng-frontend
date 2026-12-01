"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import { getListings, type Listing } from "./listings/api";

export default function Home() {
  const [listings, setListings] = useState<Listing[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getListings()
      .then(setListings)
      .catch(() => setFailed(true));
  }, []);

  return (
    <Container component="main" maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Listings
      </Typography>
      {!failed && !listings && <CircularProgress />}
      <List>
        {listings?.map((listing) => (
          <ListItemButton
            key={listing.id}
            component={Link}
            href={`/listings/${listing.id}`}
          >
            <ListItemText
              primary={listing.title}
              secondary={`${listing.city}, ${listing.country} · ${listing.price} ${listing.currency}`}
            />
          </ListItemButton>
        ))}
      </List>
    </Container>
  );
}
