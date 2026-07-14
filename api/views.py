from rest_framework import viewsets, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Category, Project, Testimonial, ContactRequest, ConstructionStep, Service, TeamMember, ProjectStyle, MaterialCategory, Material, ProjectConfiguration
from .serializers import CategorySerializer, ProjectSerializer, TestimonialSerializer, ContactRequestSerializer, ConstructionStepSerializer, ServiceSerializer, TeamMemberSerializer, ProjectStyleSerializer, MaterialCategorySerializer, MaterialSerializer, ProjectConfigurationSerializer

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]

class ProjectStyleViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ProjectStyle.objects.all()
    serializer_class = ProjectStyleSerializer
    permission_classes = [permissions.AllowAny]

class MaterialCategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = MaterialCategory.objects.all()
    serializer_class = MaterialCategorySerializer
    permission_classes = [permissions.AllowAny]

class MaterialViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Material.objects.all()
    serializer_class = MaterialSerializer
    permission_classes = [permissions.AllowAny]

class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = {
        'price': ['gte', 'lte'],
        'area': ['gte', 'lte'],
        'floors': ['exact', 'gte'],
        'category': ['exact'],
        'style': ['exact'],
        'bedrooms': ['gte'],
    }
    search_fields = ['title', 'description']
    ordering_fields = ['price', 'area', 'created_at']

class TestimonialViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer
    permission_classes = [permissions.AllowAny]

class ConstructionStepViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = ConstructionStep.objects.all()
    serializer_class = ConstructionStepSerializer
    permission_classes = [permissions.AllowAny]

class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer
    permission_classes = [permissions.AllowAny]

class TeamMemberViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TeamMember.objects.all()
    serializer_class = TeamMemberSerializer
    permission_classes = [permissions.AllowAny]

class ContactRequestViewSet(viewsets.ModelViewSet):
    queryset = ContactRequest.objects.all()
    serializer_class = ContactRequestSerializer
    permission_classes = [permissions.AllowAny] # Ideally should be AllowAny for POST, but restricted for LIST

class ProjectConfigurationViewSet(viewsets.ModelViewSet):
    queryset = ProjectConfiguration.objects.all()
    serializer_class = ProjectConfigurationSerializer
    permission_classes = [permissions.AllowAny]
