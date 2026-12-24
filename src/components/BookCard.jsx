import { Card, CardMedia, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

// Shows one book in the search results
// "book" is the data we get from Open Library
export default function BookCard({ book }) {
  const navigate = useNavigate();

  // The book key looks like "/works/OL123W". The slash would break our route,
  // so we remove the "/works/" part and keep only "OL123W"
  const id = book.key.replace("/works/", "");

  // If the book has a cover, build its image link. If not, use a placeholder picture
  const cover = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "https://via.placeholder.com/90x130?text=No+cover";

  return (
    // Clicking the card opens the details page for this book, passes the whole book object to the next page
    <Card
      sx={{ display: "flex", mb: 2 }}
      onClick={() => navigate(`/book/${id}`, { state: { book } })}
    >
      <CardMedia component="img" image={cover} alt={book.title} sx={{ width: 90 }} />
      <CardContent>
        <Typography fontWeight="bold">{book.title}</Typography>
        {/* Some books have no author, so we show a backup text */}
        <Typography variant="body2">{book.author_name?.[0] || "Unknown author"}</Typography>
        <Typography variant="caption">{book.first_publish_year}</Typography>
      </CardContent>
    </Card>
  );
}