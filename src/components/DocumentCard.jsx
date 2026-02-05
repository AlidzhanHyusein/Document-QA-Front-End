import React from "react";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import DescriptionIcon from "@mui/icons-material/Description";

const DocumentCard = ({ document, onDelete, onAskQuestion }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <DescriptionIcon sx={{ mr: 1, color: "primary.main" }} />
          <Typography variant="h6" component="div" noWrap>
            {document.filename}
          </Typography>
        </Box>

        <Box sx={{ mb: 1 }}>
          <Chip
            label={document.fileType}
            color="primary"
            size="small"
            sx={{ mr: 1 }}
          />
          <Chip
            label={formatFileSize(document.fileSizeBytes)}
            size="small"
            variant="outlined"
          />
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          Uploaded: {formatDate(document.uploadedAt)}
        </Typography>
      </CardContent>

      <CardActions>
        <Button
          size="small"
          startIcon={<QuestionAnswerIcon />}
          onClick={() => onAskQuestion(document)}
        >
          Ask Question
        </Button>
        <Button
          size="small"
          color="error"
          startIcon={<DeleteIcon />}
          onClick={() => onDelete(document.documentId)}
        >
          Delete
        </Button>
      </CardActions>
    </Card>
  );
};

export default DocumentCard;
