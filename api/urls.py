from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CategoryViewSet, ProjectViewSet, TestimonialViewSet, ContactRequestViewSet, ConstructionStepViewSet, ServiceViewSet, TeamMemberViewSet, ProjectStyleViewSet, MaterialCategoryViewSet, MaterialViewSet, ProjectConfigurationViewSet

router = DefaultRouter()
router.register(r'categories', CategoryViewSet)
router.register(r'projects', ProjectViewSet)
router.register(r'testimonials', TestimonialViewSet)
router.register(r'construction-steps', ConstructionStepViewSet)
router.register(r'services', ServiceViewSet)
router.register(r'team', TeamMemberViewSet)
router.register(r'contact', ContactRequestViewSet)
router.register(r'styles', ProjectStyleViewSet)
router.register(r'material-categories', MaterialCategoryViewSet)
router.register(r'materials', MaterialViewSet)
router.register(r'configurations', ProjectConfigurationViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
