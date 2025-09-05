import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchPosts } from "../api/posts";
import type { Post } from "../api/posts";
import { Typography, List, ListItem, ListItemText, Paper, Divider } from "@mui/material";

export default function Posts() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetchPosts().then(setPosts);
  }, []);

  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>
        Posts
      </Typography>
      <List>
        {posts.map((p, index) => (
          <div key={p.id}>
            <ListItem button component={Link} to={`/posts/${p.id}`} sx={{ borderRadius: 1 }}>
              <ListItemText primary={p.title} secondary={`ID: ${p.id}`} />
            </ListItem>
            {index < posts.length - 1 && <Divider />}
          </div>
        ))}
      </List>
    </Paper>
  );
}
