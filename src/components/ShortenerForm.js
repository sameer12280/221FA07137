import React, { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import { shortenUrl } from "../api";

export default function ShortenerForm({ onSuccess }) {
  const [url, setUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [customCode, setCustomCode] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url.startsWith("http")) {
      alert("Please enter a valid URL");
      return;
    }
    const result = await shortenUrl({
      longUrl: url,
      validity: parseInt(validity) || 30,
      shortcode: customCode,
    });
    onSuccess(result);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", gap: 2 }}>
      <TextField label="Enter URL" fullWidth value={url} onChange={(e) => setUrl(e.target.value)} />
      <TextField label="Validity (min)" value={validity} onChange={(e) => setValidity(e.target.value)} />
      <TextField label="Custom Code" value={customCode} onChange={(e) => setCustomCode(e.target.value)} />
      <Button type="submit" variant="contained">Shorten</Button>
    </Box>
  );
}
