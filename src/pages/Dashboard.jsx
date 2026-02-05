import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  Card,
  CardContent,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import documentService from "../services/documentService";
import DescriptionIcon from "@mui/icons-material/Description";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import UploadIcon from "@mui/icons-material/Upload";
import HistoryIcon from "@mui/icons-material/History";
import Layout from "../components/Layout";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalDocuments: 0,
    totalQuestions: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const documents = await documentService.getAllDocuments();
        const history = await documentService.getAllHistory();
        setStats({
          totalDocuments: documents.length,
          totalQuestions: history.length,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStats();
  }, []);

  const quickActions = [
    {
      title: "Upload Document",
      description: "Upload a new PDF or TXT document",
      icon: <UploadIcon sx={{ fontSize: 48 }} />,
      color: "#1976d2",
      action: () => navigate("/upload"),
    },
    {
      title: "My Documents",
      description: "View and manage your documents",
      icon: <DescriptionIcon sx={{ fontSize: 48 }} />,
      color: "#2e7d32",
      action: () => navigate("/documents"),
    },
    {
      title: "Ask Question",
      description: "Ask questions about your documents",
      icon: <QuestionAnswerIcon sx={{ fontSize: 48 }} />,
      color: "#ed6c02",
      action: () => navigate("/ask"),
    },
    {
      title: "View History",
      description: "See all your Q&A history",
      icon: <HistoryIcon sx={{ fontSize: 48 }} />,
      color: "#9c27b0",
      action: () => navigate("/history"),
    },
  ];

  return (
    <Layout>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" gutterBottom>
            Welcome back, {user?.username}! 👋
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your documents and ask AI-powered questions
          </Typography>
        </Box>

        {/* Stats */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, display: "flex", alignItems: "center" }}>
              <DescriptionIcon sx={{ fontSize: 48, color: "#1976d2", mr: 2 }} />
              <Box>
                <Typography variant="h4">{stats.totalDocuments}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Documents
                </Typography>
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, display: "flex", alignItems: "center" }}>
              <QuestionAnswerIcon
                sx={{ fontSize: 48, color: "#2e7d32", mr: 2 }}
              />
              <Box>
                <Typography variant="h4">{stats.totalQuestions}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Questions Asked
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* Quick Actions */}
        <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
          Quick Actions
        </Typography>
        <Grid container spacing={3}>
          {quickActions.map((action, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: "100%",
                  cursor: "pointer",
                  transition: "transform 0.2s",
                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
                onClick={action.action}
              >
                <CardContent sx={{ textAlign: "center" }}>
                  <Box sx={{ color: action.color, mb: 2 }}>{action.icon}</Box>
                  <Typography variant="h6" gutterBottom>
                    {action.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {action.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Layout>
  );
};

export default Dashboard;
