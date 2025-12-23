import {
  Container,
  TextField,
  Button,
  Box,
  Typography,
} from "@mui/material";

export default function Contact() {
  return (
    <Box sx={{ bgcolor: "#0d2137", width: "100%" }}>
      <Container sx={{ py: 8 }}>
        <Typography variant="h4" textAlign="center" mb={4} sx={{ color: "#4fc3f7" }}>
          Reserve Your Table
        </Typography>

        <Box maxWidth={500} mx="auto">
          <TextField 
            fullWidth 
            label="Your Name" 
            margin="normal"
            sx={{
              '& .MuiOutlinedInput-root': { color: '#fff', '& fieldset': { borderColor: '#4fc3f7' } },
              '& .MuiInputLabel-root': { color: '#90caf9' },
            }}
          />
          <TextField 
            fullWidth 
            label="Email Address" 
            margin="normal"
            sx={{
              '& .MuiOutlinedInput-root': { color: '#fff', '& fieldset': { borderColor: '#4fc3f7' } },
              '& .MuiInputLabel-root': { color: '#90caf9' },
            }}
          />
          <TextField
            fullWidth
            label="Special Requests"
            multiline
            rows={4}
            margin="normal"
            sx={{
              '& .MuiOutlinedInput-root': { color: '#fff', '& fieldset': { borderColor: '#4fc3f7' } },
              '& .MuiInputLabel-root': { color: '#90caf9' },
            }}
          />
          <Button 
            fullWidth 
            variant="contained" 
            sx={{ mt: 2, bgcolor: "#4fc3f7", color: "#1e3a5f", fontWeight: "bold", "&:hover": { bgcolor: "#29b6f6" } }}
          >
            Make Reservation
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
