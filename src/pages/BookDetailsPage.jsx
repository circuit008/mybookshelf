import { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { Box, Typography, Chip, CircularProgress, Alert, Button, ToggleButton, ToggleButtonGroup } from "@mui/material";

export default function BookDetailsPage({ library, addBook, updateStatus, removeBook }) {
  const navigate = useNavigate();

  // The id from the address, e.g. /book/OL123W -> id = "OL123W"
  // This is how the page knows which book to show
  const { id } = useParams();

  // Basic info sent by BookCard (missing if the page was refreshed)
  const book = useLocation().state?.book;

  const [work, setWork] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Ask Open Library for this book's details when the page opens
  useEffect(() => {
    fetch(`https://openlibrary.org/works/${id}.json`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => setWork(data))
      .catch(() => setError("Could not load this book."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <CircularProgress sx={{ display: "block", mx: "auto" }} />;
  if (error) return <Alert severity="error">{error}</Alert>;

  // The description can be plain text OR an object like { value: "text" }
  let description = "No description available.";
  if (work.description) {
    description = typeof work.description === "string" ? work.description : work.description.value;
  }

  // Cover from the search if we have it, otherwise from the details, otherwise a placeholder
  const coverId = book?.cover_i || work.covers?.[0];
  const cover = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
    : "https://placehold.co/200x300?text=No+cover";

  // Is this book already in the library? (undefined if not)
  const saved = library.find((b) => b.id === id);

  return (
    <Box>
      <Button onClick={() => navigate(-1)}>← Back</Button>

      <Box sx={{ textAlign: "center", my: 2 }}>
        <img src={cover} alt="Book cover" style={{ maxWidth: "60%" }} />
      </Box>

      <Typography variant="h5" fontWeight="bold">{book?.title || work.title}</Typography>
      <Typography color="text.secondary">
        {book?.author_name?.[0] || "Unknown author"}
        {book?.first_publish_year && ` · ${book.first_publish_year}`}
      </Typography>

      {/* Not saved yet: show the Add button. Saved: show the status buttons */}
      {!saved ? (
        <Button
          variant="contained"
          fullWidth
          sx={{ my: 2 }}
          onClick={() =>
            addBook({
              id,
              title: book?.title || work.title,
              author: book?.author_name?.[0] || "Unknown author",
              cover_i: coverId,
            })
          }
        >
          Add to Library
        </Button>
      ) : (
        <Box sx={{ my: 2 }}>
          <ToggleButtonGroup
            exclusive
            fullWidth
            size="small"
            value={saved.status}
            onChange={(e, value) => value && updateStatus(id, value)}
          >
            <ToggleButton value="want">Want to Read</ToggleButton>
            <ToggleButton value="reading">Reading</ToggleButton>
            <ToggleButton value="finished">Finished</ToggleButton>
          </ToggleButtonGroup>
          <Button color="error" onClick={() => removeBook(id)}>Remove from library</Button>
        </Box>
      )}

      {/* Up to 6 subjects as small chips */}
      <Box sx={{ my: 2, display: "flex", flexWrap: "wrap", gap: 1 }}>
        {work.subjects?.slice(0, 6).map((s) => <Chip key={s} label={s} size="small" />)}
      </Box>

      <Typography sx={{ whiteSpace: "pre-line" }}>{description}</Typography>
    </Box>
  );
}