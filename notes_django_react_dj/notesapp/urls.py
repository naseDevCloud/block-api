from django.urls import path
from . import views


urlpatterns = [
    path('notes/',views.notes, name='notes'),
    path('notes-detail/<slug:slug>/', views.notes_detail, name='notes-detail'),
    path('notes-search/',views.search_notes, name='notes-search')
]


#endpoints:
# GET_ALL_NOTES_and_CREATE_NOTE = '127.0.0.1:8000/notes'
# GET_SPECIFIC_NOTE = '127.0.0.1:8000/notes-detail/note-slug'