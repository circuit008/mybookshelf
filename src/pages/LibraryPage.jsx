import { useState } from "react";
import { Tabs, Tab, Card, CardMedia, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const STATUSES = [["want", "Want to Read"], ["reading", "Reading"], ["finished", "Finished"]];

export default function LibraryPage({ library }) {
  const [tab, setTab] = useState("want");   // which category is open
  const navigate = useNavigate();
  const shown = library.filter((b) => b.status === tab);

  return (
    <>
      {/* One tab per category, with the number of books in it */}
      <Tabs value={tab} onChange={(e, v) => setTab(v)} variant="fullWidth">
        {STATUSES.map(([value, label]) => (
          <Tab key={value} value={value}
            label={`${label} (${library.filter((b) => b.status === value).length})`} />
        ))}
      </Tabs>

      {/* Empty state */}
      {shown.length === 0 && (
        <Typography align="center" sx={{ mt: 4 }}>No books here yet. Go to Discover to add some!</Typography>
      )}

      {shown.map((b) => (
        <Card key={b.id} sx={{ display: "flex", mt: 2 }} onClick={() => navigate(`/book/${b.id}`)}>
          <CardMedia component="img" sx={{ width: 70 }} alt={b.title}
            image={b.cover_i ? `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg` : "https://via.placeholder.com/70x100?text=No+cover"} />
          <CardContent>
            <Typography fontWeight="bold">{b.title}</Typography>
            <Typography variant="body2">{b.author}</Typography>
          </CardContent>
        </Card>
      ))}
    </>
  );
}