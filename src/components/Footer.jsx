import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ bgcolor: "#0a1929", color: "#fff", p: 4, textAlign: "center" }}>
      <Typography sx={{ color: "#4fc3f7", fontWeight: "bold", fontSize: "1.2rem" }}>
        Ocean Grill
      </Typography>
      <Typography sx={{ color: "#90caf9", mt: 1 }}>
        Fresh From The Sea
      </Typography>
      <Typography sx={{ color: "#5c6b7a", mt: 2, fontSize: "0.85rem" }}>
        © 2024 Ocean Grill. All rights reserved.
      </Typography>
    </Box>
  );
}
