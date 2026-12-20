import { useState, useEffect } from "react";
import { TextField, Button, Box, CircularProgress, Alert, Typography } from "@mui/material";
import BookCard from "../components/BookCard";

export default function DiscoverPage() {
  // What the user is typing right now
  const [query, setQuery] = useState("");
  // The word we actually search for (only changes when the user presses Search)
  const [searchTerm, setSearchTerm] = useState("");
  // The red message under the text box if the input is wrong
  const [inputError, setInputError] = useState("");
  // The list of books we got from the API
  const [books, setBooks] = useState([]);
  // True while we wait for the API
  const [loading, setLoading] = useState(false);
  // Message if the API call fails
  const [error, setError] = useState("");

  // Runs when the user presses Search
  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading

    // Validation: the search must have at least 2 characters
    if (query.trim().length < 2) return setInputError("Type at least 2 characters");

    setInputError("");
    setSearchTerm(query.trim()); // this change starts the API call below
  }

  // Runs every time searchTerm changes
  useEffect(() => {
    if (!searchTerm) return; // nothing to search yet

    setLoading(true); // show the spinner
    setError("");

    fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(searchTerm)}&limit=20&fields=key,title,author_name,first_publish_year,cover_i,number_of_pages_median`)
      .then((res) => res.json())               // turn the answer into usable data
      .then((data) => setBooks(data.docs))     // save the books in state
      .catch(() => setError("Could not load books. Please try again.")) // something went wrong
      .finally(() => setLoading(false));       // hide the spinner, whatever happened
  }, [searchTerm]);

  return (
    <Box>
      {/* Search form: text box + button */}
      <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", gap: 1, mb: 2 }}>
        <TextField fullWidth size="small" label="Search books" value={query}
          onChange={(e) => setQuery(e.target.value)} error={!!inputError} helperText={inputError} />
        <Button type="submit" variant="contained">Search</Button>
      </Box>

      {/* Loading state */}
      {loading && <CircularProgress sx={{ display: "block", mx: "auto" }} />}

      {/* Error state */}
      {error && <Alert severity="error">{error}</Alert>}

      {/* Empty state: we searched, nothing went wrong, but the list is empty */}
      {!loading && !error && searchTerm && books.length === 0 && (
        <Typography align="center">No results for "{searchTerm}".</Typography>
      )}

      {/* Results: one card for each book */}
      {!loading && books.map((book) => <BookCard key={book.key} book={book} />)}
    </Box>
  );
}