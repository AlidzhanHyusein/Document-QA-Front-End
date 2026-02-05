import api from "./api";

const documentService = {
  uploadDocument: async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post("/documents/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  getAllDocuments: async () => {
    const response = await api.get("/documents");
    return response.data;
  },

  getDocumentById: async (id) => {
    const response = await api.get(`/documents/${id}`);
    return response.data;
  },

  deleteDocument: async (id) => {
    const response = await api.delete(`/documents/${id}`);
    return response.data;
  },

  askQuestion: async (documentId, question) => {
    const response = await api.post("/questions/ask", {
      documentId,
      question,
    });
    return response.data;
  },

  getAllHistory: async () => {
    const response = await api.get("/questions/history");
    return response.data;
  },

  getHistoryByDocument: async (documentId) => {
    const response = await api.get(`/questions/history/${documentId}`);
    return response.data;
  },
};

export default documentService;
