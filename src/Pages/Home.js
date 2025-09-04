import React, { useState } from "react";
import ShortenerForm from "../components/ShortenerForm";
import UrlList from "../components/UrlList";

export default function Home() {
  const [urls, setUrls] = useState([]);

  return (
    <div>
      <h2>URL Shortener</h2>
      <ShortenerForm onSuccess={(newUrl) => setUrls([...urls, newUrl])} />
      <UrlList urls={urls} />
    </div>
  );
}
