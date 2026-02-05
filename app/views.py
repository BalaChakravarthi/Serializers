from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Students
from .serializers import StudentsSerializer


# Create your views here.
def home(request):
    return render(request,'home1.html')

@api_view(['POST'])
def add_student(request):
    serializer = StudentsSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors)

@api_view(['GET'])
def get_student(request):
    students = Students.objects.all()
    serializer = StudentsSerializer(students, many=True)
    return Response(serializer.data)


@api_view(['PUT'])
def update_student(request,id):
    student = Students.objects.get(id=id)
    serializer = StudentsSerializer(student, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors)

@api_view(['DELETE'])
def delete_student(request,id):
    student = Students.objects.get(id= id)
    student.delete()
    return Response("Student deleted successfully")
