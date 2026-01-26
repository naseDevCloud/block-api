from django.db import models
from django.utils.text import slugify
from django.utils.crypto import get_random_string

# Create your models here.


class Notes(models.Model):
    
    CATEGORY = (
        ('BUSINESS','business'),
        ('PERSONAL','personal'),
        ('IMPORTANT','important')
    )

    title = models.CharField(max_length=100)
    content = models.TextField()
    slug = models.SlugField(unique=True, blank=True, null=True)
    category = models.CharField(max_length=15, choices=CATEGORY, default='PERSONAL')
    created = models.DateTimeField(auto_now_add=True)
    updated = models.DateTimeField(auto_now=True)

    def __str__(self):
        
        return self.title

    def save(self,*args,**kwargs):
        if not self.slug:
            #Genera el Slug Inicial
            slug_base = slugify(self.title)
            slug = slug_base 

            #Chequea que el slug es unico y se modifique si es necesario

            if Notes.objects.filter(slug=slug).exists():
                slug = f'{slug_base}-{get_random_string(5)}'

            self.slug = slug
        super(Notes, self).save(*args,**kwargs)