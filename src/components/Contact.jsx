import {
  Container,
  TextField,
  Button,
  Box,
  Typography,
} from "@mui/material";

export default function Contact() {
  return (
    <Box sx={{ bgcolor: "#020617", width: "100%" }}>
      <Container sx={{ py: 10 }}>
        <Typography
          variant="h4"
          textAlign="center"
          mb={5}
          sx={{ color: "#a855f7", fontWeight: "bold" }}
        >
          Contact Me
        </Typography>

        <Box maxWidth={520} mx="auto">
          <TextField
            fullWidth
            label="Your Name"
            margin="normal"
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#e5e7eb",
                "& fieldset": { borderColor: "#a855f7" },
                "&:hover fieldset": { borderColor: "#a855f7" },
                "&.Mui-focused fieldset": { borderColor: "#a855f7" },
              },
              "& .MuiInputLabel-root": { color: "#bae6fd" },
            }}
          />

          <TextField
            fullWidth
            label="Email Address"
            margin="normal"
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#e5e7eb",
                "& fieldset": { borderColor: "#a855f7" },
                "&:hover fieldset": { borderColor: "#a855f7" },
                "&.Mui-focused fieldset": { borderColor: "#a855f7" },
              },
              "& .MuiInputLabel-root": { color: "#bae6fd" },
            }}
          />

          <TextField
            fullWidth
            label="Your Message"
            multiline
            rows={4}
            margin="normal"
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#e5e7eb",
                "& fieldset": { borderColor: "#a855f7" },
                "&:hover fieldset": { borderColor: "#a855f7" },
                "&.Mui-focused fieldset": { borderColor: "#a855f7" },
              },
              "& .MuiInputLabel-root": { color: "#bae6fd" },
            }}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              py: 1.2,
              bgcolor: "#a855f7",
              color: "#020617",
              fontWeight: "bold",
              fontSize: "1rem",
              "&:hover": {
                bgcolor: "#a855f7",
              },
            }}
          >
            Send Message
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
