import { Container, Typography } from "@mui/material";

function Home() {
  return (
    <Container sx={{ textAlign: "center", marginTop: 5 }}>
      <Typography variant="h2" style={{ fontFamily: "Chalkduster, fantasy", color: "white" }}>
        📝 Chalk Notes
      </Typography>
      <Typography variant="h6" style={{ color: "#ccc", marginTop: 20 }}>
        A nostalgic chalkboard-style notes app. Login to start writing your sticky notes!
      </Typography>
    </Container>
  );
}

export default Home;
