import { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { AppBar, Toolbar, Typography, Container, BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import DiscoverPage from "./pages/DiscoverPage";
import BookDetailsPage from "./pages/BookDetailsPage";
import LibraryPage from "./pages/LibraryPage";

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const tab = location.pathname.startsWith("/library") ? "/library" : "/";

  // The whole library lives here. It is loaded from localStorage when the app opens
  const [library, setLibrary] = useState(
    () => JSON.parse(localStorage.getItem("library")) || []
  );

  // Every time the library changes, save it in the browser
  useEffect(() => {
    localStorage.setItem("library", JSON.stringify(library));
  }, [library]);

  // Add a new book (it starts as "Want to Read")
  function addBook(book) {
    setLibrary([...library, { ...book, status: "want" }]);
  }
  // Change the status of one book
  function updateStatus(id, status) {
    setLibrary(library.map((b) => (b.id === id ? { ...b, status } : b)));
  }
  // Remove one book
  function removeBook(id) {
    setLibrary(library.filter((b) => b.id !== id));
  }

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">MyBookShelf</Typography>
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 2, pb: 10 }}>
        <Routes>
          <Route path="/" element={<DiscoverPage />} />
          <Route
            path="/book/:id"
            element={
              <BookDetailsPage
                library={library}
                addBook={addBook}
                updateStatus={updateStatus}
                removeBook={removeBook}
              />
            }
          />
          <Route path="/library" element={<LibraryPage library={library} />} />
        </Routes>
      </Container>

      <Paper sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }} elevation={3}>
        <BottomNavigation value={tab} onChange={(e, v) => navigate(v)}>
          <BottomNavigationAction label="Discover" value="/" icon={<SearchIcon />} />
          <BottomNavigationAction label="My Library" value="/library" icon={<LibraryBooksIcon />} />
        </BottomNavigation>
      </Paper>
    </>
  );
}