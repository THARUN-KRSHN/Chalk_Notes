import { useState, useEffect } from "react";
import { Container, TextField, Button, Box } from "@mui/material";
import api from "../api/axios";
import NoteCard from "../components/NoteCard";

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    const res = await api.get("/notes/");
    setNotes(res.data);
  };

  const handleAddNote = async () => {
    await api.post("/notes/", { title, content });
    setTitle("");
    setContent("");
    fetchNotes();
  };

  const handleDelete = async (id) => {
    await api.delete(`/notes/${id}/`);
    fetchNotes();
  };

  const handleEdit = async (note) => {
    const newTitle = prompt("Edit Title", note.title);
    const newContent = prompt("Edit Content", note.content);
    await api.put(`/notes/${note.id}/`, { title: newTitle, content: newContent });
    fetchNotes();
  };

  return (
    <Container>
      <Box sx={{ display: "flex", gap: 2, marginTop: 2 }}>
        <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <TextField label="Content" value={content} onChange={(e) => setContent(e.target.value)} />
        <Button variant="contained" onClick={handleAddNote}>Add</Button>
      </Box>
      <Box sx={{ display: "flex", flexWrap: "wrap", marginTop: 3 }}>
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} onDelete={handleDelete} onEdit={handleEdit} />
        ))}
      </Box>
    </Container>
  );
}

export default Dashboard;
