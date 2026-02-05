import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Box,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import documentService from "../services/documentService";
import DocumentCard from "../components/DocumentCard";
import Layout from "../components/Layout";

const Documents = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });
  const navigate = useNavigate();

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      setLoading(true);
      const data = await documentService.getAllDocuments();
      setDocuments(data);
      setError("");
    } catch (err) {
      setError("Failed to load documents");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await documentService.deleteDocument(deleteDialog.id);
      setDocuments(
        documents.filter((doc) => doc.documentId !== deleteDialog.id),
      );
      setDeleteDialog({ open: false, id: null });
    } catch (err) {
      setError("Failed to delete document");
      console.error(err);
    }
  };

  const handleAskQuestion = (document) => {
    navigate("/ask", { state: { document } });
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
            My Documents
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {documents.length} document{documents.length !== 1 ? "s" : ""}{" "}
            uploaded
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {documents.length === 0 ? (
          <Box textAlign="center" sx={{ mt: 8 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No documents uploaded yet
            </Typography>
            <Button
              variant="contained"
              onClick={() => navigate("/upload")}
              sx={{ mt: 2 }}
            >
              Upload Your First Document
            </Button>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {documents.map((document) => (
              <Grid item xs={12} sm={6} md={4} key={document.documentId}>
                <DocumentCard
                  document={document}
                  onDelete={(id) => setDeleteDialog({ open: true, id })}
                  onAskQuestion={handleAskQuestion}
                />
              </Grid>
            ))}
          </Grid>
        )}

        {}
        <Dialog
          open={deleteDialog.open}
          onClose={() => setDeleteDialog({ open: false, id: null })}
        >
          <DialogTitle>Confirm Delete</DialogTitle>
          <DialogContent>
            Are you sure you want to delete this document? This action cannot be
            undone.
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteDialog({ open: false, id: null })}>
              Cancel
            </Button>
            <Button onClick={handleDelete} color="error" variant="contained">
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Layout>
  );
};

export default Documents;
