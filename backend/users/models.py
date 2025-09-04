from django.contrib.auth.models import AbstractUser
from django.db import models
import hashlib

class CustomUser(AbstractUser):
    email = models.EmailField(unique=True)  # Keep email unique for Django auth

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username"]  # still keep username optional for Django

class NotesSession(models.Model):
    email = models.EmailField()
    password_hash = models.CharField(max_length=128)  # Store hashed password for session identification
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE, related_name='sessions')
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['email', 'password_hash']
        
    @staticmethod
    def generate_password_hash(password):
        # Simple hash function to create a unique identifier for the password
        return hashlib.sha256(password.encode()).hexdigest()
        
    def __str__(self):
        return f"{self.email} - {self.created_at}"
