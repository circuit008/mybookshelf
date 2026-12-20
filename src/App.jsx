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
          <Route path="/book/:id" element={<BookDetailsPage />} />
          <Route path="/library" element={<LibraryPage />} />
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