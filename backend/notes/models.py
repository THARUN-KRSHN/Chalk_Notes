from django.db import models
from users.models import CustomUser, NotesSession

class Note(models.Model):
    session = models.ForeignKey(NotesSession, on_delete=models.CASCADE, related_name="notes", null=True)
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name="notes", null=True)  # Keep for backward compatibility
    title = models.CharField(max_length=255)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
