from rest_framework import serializers
from django.contrib.auth.models import User

# Ensure this matches what useAuth.js expects!
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email']