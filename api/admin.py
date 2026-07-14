from django.contrib import admin

from .models import Category, Project, Testimonial, ContactRequest, ConstructionStep, Service, TeamMember

admin.site.register(Category)
admin.site.register(Project)
admin.site.register(Testimonial)
admin.site.register(ContactRequest)
admin.site.register(ConstructionStep)
admin.site.register(Service)
admin.site.register(TeamMember)
