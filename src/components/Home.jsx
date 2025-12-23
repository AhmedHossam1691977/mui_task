import { Box, Typography, Button } from "@mui/material";

export default function Home() {
  return (
    <Box
      sx={{
        minHeight: "90vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        backgroundImage: "linear-gradient(rgba(30,58,95,0.85), rgba(30,58,95,0.85)), url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
      }}
    >
      <Typography variant="h3" gutterBottom sx={{ color: "#4fc3f7", fontWeight: "bold" }}>
        Fresh Seafood & Fine Dining
      </Typography>
      <Typography variant="h6" sx={{ mb: 4, maxWidth: "600px", fontWeight: 300 }}>
        Dive into an ocean of flavors with our expertly crafted dishes.
      </Typography>

      <Button variant="contained" size="large" sx={{ bgcolor: "#4fc3f7", color: "#1e3a5f", fontWeight: "bold", "&:hover": { bgcolor: "#29b6f6" } }}>
        View Our Menu
      </Button>
    </Box>
  );
}
