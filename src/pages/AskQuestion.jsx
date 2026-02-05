import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Box,
  Paper,
  TextField,
  Button,
  MenuItem,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import { useLocation } from "react-router-dom";
import documentService from "../services/documentService";
import SendIcon from "@mui/icons-material/Send";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import Layout from "../components/Layout";

const AskQuestion = () => {
  const location = useLocation();
  const [documents, setDocuments] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDocuments();

    if (location.state?.document) {
      setSelectedDocument(location.state.document.documentId);
    }
  }, [location]);

  const fetchDocuments = async () => {
    try {
      const data = await documentService.getAllDocuments();
      setDocuments(data);
    } catch (err) {
      setError("Failed to load documents");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedDocument || !question.trim()) {
      setError("Please select a document and enter a question");
      return;
    }

    setLoading(true);
    setError("");
    setAnswer(null);

    try {
      const response = await documentService.askQuestion(
        selectedDocument,
        question,
      );
      setAnswer(response);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to get answer. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Container maxWidth="md">
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Ask a Question
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Ask questions about your uploaded documents
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Paper sx={{ p: 4, mb: 3 }}>
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              select
              fullWidth
              label="Select Document"
              value={selectedDocument}
              onChange={(e) => setSelectedDocument(e.target.value)}
              sx={{ mb: 3 }}
              required
            >
              {documents.map((doc) => (
                <MenuItem key={doc.documentId} value={doc.documentId}>
                  {doc.filename}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              fullWidth
              multiline
              rows={4}
              label="Your Question"
              placeholder="What would you like to know about this document?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              sx={{ mb: 3 }}
              required
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading || !selectedDocument || !question.trim()}
              startIcon={
                loading ? <CircularProgress size={20} /> : <SendIcon />
              }
            >
              {loading ? "Getting Answer..." : "Ask Question"}
            </Button>
          </Box>
        </Paper>

        {answer && (
          <Card sx={{ bgcolor: "#f5f5f5" }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <SmartToyIcon sx={{ mr: 1, color: "primary.main" }} />
                <Typography variant="h6">AI Answer</Typography>
              </Box>

              <Divider sx={{ mb: 2 }} />

              <Typography variant="body2" color="text.secondary" gutterBottom>
                <strong>Question:</strong> {answer.question}
              </Typography>

              <Typography
                variant="body1"
                sx={{ mt: 2, whiteSpace: "pre-wrap" }}
              >
                {answer.answer}
              </Typography>

              <Box
                sx={{ mt: 2, display: "flex", justifyContent: "space-between" }}
              >
                <Typography variant="caption" color="text.secondary">
                  Source: {answer.source}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Document: {answer.filename}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        )}
      </Container>
    </Layout>
  );
};

export default AskQuestion;
