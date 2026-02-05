from django.db import models

class Students(models.Model):
    name=models.CharField(max_length=50)
    age=models.IntegerField()
    department=models.CharField(max_length=50)
    college=models.CharField(max_length=50)

    def __str__(self):
        return self.name

# Create your models here.