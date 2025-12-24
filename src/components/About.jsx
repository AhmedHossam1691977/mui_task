import { Grid, Typography, Container, Box, Stack, Chip } from "@mui/material";

export default function About() {
  return (
    <Box sx={{ bgcolor: "#020617", width: "100%" }}>
      <Container sx={{ py: 10 }}>
        <Grid container spacing={6} alignItems="center">
          
          {/* Image */}
          <Grid item xs={12} md={5}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1610563166150-b34df4f3bcd2?w=600"
              alt="Developer workspace"
              sx={{
                width: "100%",
                borderRadius: 3,
                objectFit: "cover",
                boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
              }}
            />
          </Grid>

          {/* Content */}
          <Grid item xs={12} md={7}>
            <Typography
              variant="h4"
              mb={2}
              sx={{ color: "#a855f7", fontWeight: "bold" }}
            >
              About Me
            </Typography>

            <Typography
              sx={{
                color: "#cbd5f5",
                lineHeight: 1.9,
                mb: 3,
              }}
            >
              I’m a passionate Frontend Developer with a strong focus on building
              modern, scalable, and user-friendly web applications. Currently
              studying at ITI, I enjoy turning complex problems into clean and
              elegant solutions using modern technologies.
            </Typography>

            <Typography
              sx={{
                color: "#cbd5f5",
                lineHeight: 1.9,
                mb: 4,
              }}
            >
              My main focus is writing clean, maintainable code and creating
              seamless user experiences that balance performance and design.
            </Typography>

            {/* Tech Stack */}
            <Stack direction="row" spacing={1} flexWrap="wrap">
              {[
                "React",
                "JavaScript",
                "TypeScript",
                "Material UI",
                "HTML",
                "CSS",
                "Git",
              ].map((tech) => (
                <Chip
                  key={tech}
                  label={tech}
                  sx={{
                    mb: 1,
                    bgcolor: "#0f172a",
                    color: "#a855f7",
                    border: "1px solid #a855f7",
                    fontWeight: 500,
                  }}
                />
              ))}
            </Stack>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
