from django.contrib import admin
from .models import Notes

# Register your models here.

class NotesAdmin(admin.ModelAdmin):
    list_display = ['title','category','created','updated']
    verbose_name = 'Nota'
    verbose_name_plural ='Notas'
    

admin.site.register(Notes, NotesAdmin)