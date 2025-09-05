import { useState } from "react";
import { uploadPost } from "../api/posts";
import { Box, Button, Typography, Paper } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);

  const handleUpload = async () => {
    if (!file) return;
    await uploadPost(file);
    alert("Uploaded!");
  };

  return (
    <Paper sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>
        Upload Markdown
      </Typography>
      <Box display="flex" alignItems="center" gap={2}>
        <Button variant="contained" component="label" startIcon={<CloudUploadIcon />}>
          Choose File
          <input type="file" hidden accept=".md" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        </Button>
        <Typography>{file ? file.name : "No file selected"}</Typography>
      </Box>
      <Box mt={2}>
        <Button variant="contained" color="primary" onClick={handleUpload} disabled={!file}>
          Upload
        </Button>
      </Box>
    </Paper>
  );
}
