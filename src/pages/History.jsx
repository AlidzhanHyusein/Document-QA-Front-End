import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Box,
  Paper,
  CircularProgress,
  Alert,
  Card,
  CardContent,
  Divider,
  Chip,
  TextField,
  MenuItem,
} from "@mui/material";
import documentService from "../services/documentService";
import Layout from "../components/Layout";
import HistoryIcon from "@mui/icons-material/History";

const History = () => {
  const [history, setHistory] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [historyData, documentsData] = await Promise.all([
        documentService.getAllHistory(),
        documentService.getAllDocuments(),
      ]);
      setHistory(historyData);
      setDocuments(documentsData);
      setError("");
    } catch (err) {
      setError("Failed to load history");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = async (e) => {
    const value = e.target.value;
    setSelectedDocument(value);

    if (value === "all") {
      fetchData();
    } else {
      try {
        setLoading(true);
        const data = await documentService.getHistoryByDocument(value);
        setHistory(data);
      } catch (err) {
        setError("Failed to load filtered history");
      } finally {
        setLoading(false);
      }
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <Layout>
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="60vh"
        >
          <CircularProgress />
        </Box>
      </Layout>
    );
  }

  return (
    <Layout>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Question History
          </Typography>
          <Typography variant="body1" color="text.secondary">
            View all your past questions and answers
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <Paper sx={{ p: 3, mb: 3 }}>
          <TextField
            select
            label="Filter by Document"
            value={selectedDocument}
            onChange={handleFilterChange}
            sx={{ minWidth: 300 }}
          >
            <MenuItem value="all">All Documents</MenuItem>
            {documents.map((doc) => (
              <MenuItem key={doc.documentId} value={doc.documentId}>
                {doc.filename}
              </MenuItem>
            ))}
          </TextField>
        </Paper>

        {history.length === 0 ? (
          <Box textAlign="center" sx={{ mt: 8 }}>
            <HistoryIcon
              sx={{ fontSize: 64, color: "text.secondary", mb: 2 }}
            />
            <Typography variant="h6" color="text.secondary">
              No questions asked yet
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Start asking questions about your documents!
            </Typography>
          </Box>
        ) : (
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Showing {history.length} question{history.length !== 1 ? "s" : ""}
            </Typography>

            {history.map((item) => (
              <Card key={item.id} sx={{ mb: 2 }}>
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 2,
                    }}
                  >
                    <Chip
                      label={item.documentFilename}
                      color="primary"
                      size="small"
                    />
                    <Typography variant="caption" color="text.secondary">
                      {formatDate(item.askedAt)}
                    </Typography>
                  </Box>

                  <Typography variant="subtitle2" color="primary" gutterBottom>
                    Q: {item.question}
                  </Typography>

                  <Divider sx={{ my: 1 }} />

                  <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
                    <strong>A:</strong> {item.answer}
                  </Typography>

                  <Box
                    sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}
                  >
                    <Chip
                      label={`Response time: ${item.responseTimeMs}ms`}
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Container>
    </Layout>
  );
};

export default History;
