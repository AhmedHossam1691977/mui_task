import { Box, Typography, Button, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";

export default function Home() {
  return (
    <Box
      sx={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
        background:
          "linear-gradient(135deg, #020617 0%, #0f172a 50%, #020617 100%)",
        color: "#e5e7eb",
      }}
    >
      <Box sx={{ maxWidth: "900px", textAlign: "center" }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            mb: 2,
            color: "#a855f7",
          }}
        >
          Hi, I’m Ahmed 👋
        </Typography>

        <Typography
          variant="h5"
          sx={{
            fontWeight: 500,
            mb: 2,
          }}
        >
          Frontend Developer
        </Typography>

        <Typography
          variant="body1"
          sx={{
            maxWidth: "700px",
            mx: "auto",
            mb: 4,
            color: "#cbd5f5",
            lineHeight: 1.8,
          }}
        >
          I build modern, responsive, and high-performance web applications
          using React, Material UI, and modern JavaScript tools.
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="center"
        >
          <Button
            component={NavLink}
            to="/projects"
            variant="contained"
            size="large"
            sx={{
              bgcolor: "#a855f7",
              fontWeight: "bold",
              px: 4,
              "&:hover": {
                bgcolor: "#9333ea",
              },
            }}
          >
            View Projects
          </Button>

          <Button
            component={NavLink}
            to="/contact"
            variant="outlined"
            size="large"
            sx={{
              color: "#a855f7",
              borderColor: "#a855f7",
              fontWeight: "bold",
              px: 4,
              "&:hover": {
                bgcolor: "rgba(168,85,247,0.1)",
                borderColor: "#c084fc",
              },
            }}
          >
            Contact Me
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
