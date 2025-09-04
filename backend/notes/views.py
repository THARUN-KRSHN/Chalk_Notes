from rest_framework import viewsets, permissions
from .models import Note
from .serializers import NoteSerializer
from users.models import NotesSession
from rest_framework.exceptions import PermissionDenied

class NoteViewSet(viewsets.ModelViewSet):
    serializer_class = NoteSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_session(self):
        # Get session_id from token payload
        session_id = self.request.auth.payload.get('session_id')
        if not session_id:
            raise PermissionDenied("No session found in token")
            
        try:
            # Get the session object
            return NotesSession.objects.get(id=session_id, user=self.request.user)
        except NotesSession.DoesNotExist:
            raise PermissionDenied("Invalid session")

    def get_queryset(self):
        session = self.get_session()
        return Note.objects.filter(session=session)

    def perform_create(self, serializer):
        session = self.get_session()
        serializer.save(session=session)
