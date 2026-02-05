import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Alert,
  LinearProgress,
  Chip,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import documentService from "../services/documentService";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Layout from "../components/Layout";

const UploadDocument = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      const fileType = selectedFile.name.split(".").pop().toUpperCase();

      if (fileType !== "PDF" && fileType !== "TXT") {
        setError("Only PDF and TXT files are allowed");
        setFile(null);
        return;
      }

      if (selectedFile.size > 10 * 1024 * 1024) {
        setError("File size must be less than 10MB");
        setFile(null);
        return;
      }

      setFile(selectedFile);
      setError("");
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first");
      return;
    }

    setUploading(true);
    setError("");

    try {
      await documentService.uploadDocument(file);
      setSuccess(true);
      setTimeout(() => {
        navigate("/documents");
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.message || "Upload failed. Please try again.",
      );
    } finally {
      setUploading(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  return (
    <Layout>
      <Container maxWidth="md">
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Upload Document
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Upload a PDF or TXT file to ask questions about it
          </Typography>
        </Box>

        <Paper sx={{ p: 4 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mb: 3 }} icon={<CheckCircleIcon />}>
              Document uploaded successfully! Redirecting...
            </Alert>
          )}

          <Box
            sx={{
              border: "2px dashed #ccc",
              borderRadius: 2,
              p: 4,
              textAlign: "center",
              mb: 3,
              cursor: "pointer",
              "&:hover": {
                borderColor: "primary.main",
                backgroundColor: "action.hover",
              },
            }}
            onClick={() => document.getElementById("file-input").click()}
          >
            <input
              id="file-input"
              type="file"
              accept=".pdf,.txt"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />

            <CloudUploadIcon
              sx={{ fontSize: 64, color: "primary.main", mb: 2 }}
            />

            <Typography variant="h6" gutterBottom>
              {file ? file.name : "Click to select a file"}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Supported formats: PDF, TXT (Max 10MB)
            </Typography>

            {file && (
              <Box sx={{ mt: 2 }}>
                <Chip
                  label={file.name.split(".").pop().toUpperCase()}
                  color="primary"
                  sx={{ mr: 1 }}
                />
                <Chip label={formatFileSize(file.size)} variant="outlined" />
              </Box>
            )}
          </Box>

          {uploading && <LinearProgress sx={{ mb: 2 }} />}

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="contained"
              fullWidth
              onClick={handleUpload}
              disabled={!file || uploading}
              startIcon={<CloudUploadIcon />}
            >
              {uploading ? "Uploading..." : "Upload Document"}
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate("/documents")}
              disabled={uploading}
            >
              Cancel
            </Button>
          </Box>
        </Paper>
      </Container>
    </Layout>
  );
};

export default UploadDocument;
