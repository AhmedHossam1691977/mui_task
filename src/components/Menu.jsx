import {
  Grid,
  Card,
  CardContent,
  Typography,
  Container,
  Box,
} from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import SpeedIcon from "@mui/icons-material/Speed";

const services = [
  {
    title: "Web Development",
    sub: "Modern & responsive web applications",
    icon: <CodeIcon fontSize="large" />,
  },
  {
    title: "UI / UX Design",
    sub: "Clean, user-friendly interfaces",
    icon: <DesignServicesIcon fontSize="large" />,
  },
  {
    title: "Performance Optimization",
    sub: "Fast loading & smooth experience",
    icon: <SpeedIcon fontSize="large" />,
  },
];

export default function Menu() {
  return (
    <Box sx={{ bgcolor: "#020617", width: "100%" }}>
      <Container
        maxWidth="lg"
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          py: 8,
        }}
      >
        <Typography
          variant="h3"
          align="center"
          gutterBottom
          sx={{ mb: 6, color: "#a855f7", fontWeight: "bold" }}
        >
          My Services
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {services.map((service) => (
            <Grid item xs={12} sm={6} md={4} key={service.title}>
              <Card
                sx={{
                  height: "100%",
                  bgcolor: "#0f172a",
                  color: "#e5e7eb",
                  textAlign: "center",
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 20px 40px rgba(168,85,247,0.25)",
                  },
                }}
              >
                <CardContent sx={{ py: 5 }}>
                  <Box sx={{ color: "#a855f7", mb: 2 }}>
                    {service.icon}
                  </Box>

                  <Typography variant="h5" sx={{ mb: 1, fontWeight: "bold" }}>
                    {service.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ color: "#cbd5f5", lineHeight: 1.7 }}
                  >
                    {service.sub}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
