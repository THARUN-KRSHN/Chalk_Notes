from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from .models import CustomUser, NotesSession
from django.db import transaction
import re

# Helper function to validate email format
def is_valid_email(email):
    email_regex = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(email_regex, email) is not None

# Login/Register user (combined function)
@api_view(['POST'])
@permission_classes([AllowAny])
def loginUser(request):
    data = request.data
    email = data.get('email', '')
    password = data.get('password', '')
    
    # Validate email format
    if not is_valid_email(email):
        return Response({"error": "Invalid email format"}, status=status.HTTP_400_BAD_REQUEST)
    
    # Generate password hash for session identification
    password_hash = NotesSession.generate_password_hash(password)
    
    # Try to find an existing session with this email+password combination
    session = NotesSession.objects.filter(email=email, password_hash=password_hash).first()
    
    if session:
        # Session exists, return tokens for this user
        user = session.user
    else:
        # No session exists, create a new one
        with transaction.atomic():
            # Get or create a user with this email
            try:
                user = CustomUser.objects.get(email=email)
            except CustomUser.DoesNotExist:
                # Create a new user if none exists with this email
                username = f"{email.split('@')[0]}_{NotesSession.objects.count() + 1}"
                user = CustomUser.objects.create_user(
                    username=username,
                    email=email,
                    password=password  # This is just for Django auth, not used for sessions
                )
            
            # Create a new session for this email+password
            session = NotesSession.objects.create(
                email=email,
                password_hash=password_hash,
                user=user
            )
    
    # Generate JWT tokens
    refresh = RefreshToken.for_user(user)
    
    # Add session_id to token payload
    refresh['session_id'] = session.id
    
    return Response({
        "refresh": str(refresh),
        "access": str(refresh.access_token),
        "user": {"id": user.id, "email": email, "session_id": session.id}
    }, status=status.HTTP_200_OK)

# For backward compatibility, keep registerUser but redirect to loginUser
@api_view(['POST'])
@permission_classes([AllowAny])
def registerUser(request):
    return loginUser(request)
