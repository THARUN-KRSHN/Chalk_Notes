import { Card, CardContent, Typography, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useMemo } from "react";

function NoteCard({ note, onDelete, onEdit }) {
  // Array of pastel colors for sticky notes wrapped in useMemo
  const pastelColors = useMemo(() => [
    "#FFEB3B", // yellow
    "#FFCDD2", // light red
    "#C8E6C9", // light green
    "#BBDEFB", // light blue
    "#FFF9C4"  // light cream
  ], []);
  
  // Use useMemo to keep the same color for the same note during re-renders
  const noteColor = useMemo(() => {
    // Generate a consistent index based on the note id
    const colorIndex = note.id % pastelColors.length;
    return pastelColors[colorIndex];
  }, [note.id, pastelColors]);

  return (
    <Card 
      sx={{ 
        background: noteColor, 
        width: 200, 
        margin: 2, 
        padding: 1, 
        boxShadow: 3, 
        transform: "rotate(-2deg)" 
      }}
    >
      <CardContent>
        <Typography variant="h6">{note.title}</Typography>
        <Typography variant="body2">{note.content}</Typography>
      </CardContent>
      <IconButton onClick={() => onEdit(note)}><EditIcon /></IconButton>
      <IconButton onClick={() => onDelete(note.id)}><DeleteIcon /></IconButton>
    </Card>
  );
}

export default NoteCard;
