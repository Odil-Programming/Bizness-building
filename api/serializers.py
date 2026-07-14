from rest_framework import serializers
from .models import Category, Project, Testimonial, ContactRequest, ConstructionStep, Service, TeamMember, ProjectStyle, MaterialCategory, Material, ProjectConfiguration

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

class ProjectStyleSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectStyle
        fields = '__all__'

class MaterialCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = MaterialCategory
        fields = '__all__'

class MaterialSerializer(serializers.ModelSerializer):
    category = MaterialCategorySerializer(read_only=True)
    
    class Meta:
        model = Material
        fields = '__all__'

class ProjectSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    style = ProjectStyleSerializer(read_only=True)
    
    class Meta:
        model = Project
        fields = '__all__'

class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = '__all__'

class ConstructionStepSerializer(serializers.ModelSerializer):
    class Meta:
        model = ConstructionStep
        fields = '__all__'

class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = '__all__'

class TeamMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = TeamMember
        fields = '__all__'

class ContactRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactRequest
        fields = '__all__'

class ProjectConfigurationSerializer(serializers.ModelSerializer):
    selected_materials_details = MaterialSerializer(source='selected_materials', many=True, read_only=True)
    base_project_details = ProjectSerializer(source='base_project', read_only=True)

    class Meta:
        model = ProjectConfiguration
        fields = '__all__'
