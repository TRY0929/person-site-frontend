import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { fetchPostContent } from "../api/posts";
import { Paper, Typography } from "@mui/material";

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const [content, setContent] = useState("");

  useEffect(() => {
    if (!id) return;
    fetchPostContent(id).then(setContent);
  }, [id]);

  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        {id}
      </Typography>
      <Typography component="div" sx={{ mt: 2 }}>
        <ReactMarkdown>{content}</ReactMarkdown>
      </Typography>
    </Paper>
  );
}
