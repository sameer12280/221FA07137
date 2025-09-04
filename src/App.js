import React, { useState, useEffect } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import axios from "axios";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [allUrls, setAllUrls] = useState([]);

  const loadUrls = async () => {
    try {
      const res = await axios.get("/api/stats");
      setAllUrls(res.data);
    } catch (err) {
      console.log("Error while loading urls", err);
    }
  };

  useEffect(() => {
    loadUrls();
  }, []);
  const handleShorten = async (e) => {
    e.preventDefault();
    if (longUrl === "") return;

    try {
      const res = await axios.post("/api/shorten", {
        longUrl: longUrl,
        validity: 30, // days
      });
      setShortUrl(res.data.shortUrl);
      setLongUrl("");
      loadUrls();
    } catch (err) {
      console.log("Error while shortening url", err);
    }
  };

  return (
    <Container maxWidth="md" style={{ marginTop: "40px" }}>
      <Typography variant="h5" gutterBottom>
        Simple URL Shortener
      </Typography>

      <form onSubmit={handleShorten} style={{ marginBottom: "20px" }}>
        <TextField
          label="Enter URL"
          fullWidth
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          style={{ marginBottom: "10px" }}
        />
        <Button type="submit" variant="contained" color="primary">
          Shorten
        </Button>
      </form>

      {shortUrl && (
        <Typography variant="body1" style={{ marginBottom: "20px" }}>
          Short URL: <a href={shortUrl}>{shortUrl}</a>
        </Typography>
      )}

      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Short URL</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Clicks</TableCell>
              <TableCell>Expiry</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {allUrls.map((u) => (
              <TableRow key={u.shortUrl}>
                <TableCell>
                  <a href={u.shortUrl}>{u.shortUrl}</a>
                </TableCell>
                <TableCell>{u.longUrl}</TableCell>
                <TableCell>{u.clicks}</TableCell>
                <TableCell>
                  {new Date(u.expiresAt).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}

export default App;
