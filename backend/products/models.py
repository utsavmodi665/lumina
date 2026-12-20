from django.db import models


class Display(models.Model):
    class Category(models.TextChoices):
        INDOOR = 'Indoor'
        OUTDOOR = 'Outdoor'
        RENTAL = 'Rental'

    name = models.CharField(max_length=120)
    category = models.CharField(max_length=20, choices=Category.choices)
    pitch = models.CharField(max_length=10, help_text='Pixel pitch, e.g. P2.5')
    size = models.CharField(max_length=40, help_text='Typical wall size, e.g. 4 x 2.5 m')
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.name
