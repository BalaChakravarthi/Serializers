from django.urls import path
from .views import home,delete_student, update_student, add_student, get_student

urlpatterns=[
    path("",home),
    path("addstudent/",add_student),
    path("getstudent/",get_student),
    path("updatestudent/<int:id>/",update_student),
    path("deletestudent/<int:id>/",delete_student)
]