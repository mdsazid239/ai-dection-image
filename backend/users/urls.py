from django.urls import path
from . import views
urlpatterns = [
    path('users/me/', views.get_current_user, name='current_user'),
    path('register/', views.register_user, name='register'),
    path('rooms/', views.room_messages, name='chat_rooms'),
]