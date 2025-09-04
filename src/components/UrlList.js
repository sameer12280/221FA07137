import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

export default function UrlList({ urls }) {
  return (
    <div>
      {urls.map((u, idx) => (
        <Card key={idx} sx={{ my: 2 }}>
          <CardContent>
            <Typography>Original: {u.longUrl}</Typography>
            <Typography>Short: <a href={u.shortUrl}>{u.shortUrl}</a></Typography>
            <Typography>Expiry: {u.expiry}</Typography>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
