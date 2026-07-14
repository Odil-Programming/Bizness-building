from django.db import models

class Category(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)

    def __str__(self):
        return self.name

class ProjectStyle(models.Model):
    name = models.CharField(max_length=100)
    image = models.ImageField(upload_to='styles/', blank=True, null=True)

    def __str__(self):
        return self.name

class MaterialCategory(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)

    def __str__(self):
        return self.name

class Material(models.Model):
    category = models.ForeignKey(MaterialCategory, related_name='materials', on_delete=models.CASCADE)
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    advantages = models.TextField(blank=True, help_text="Bullet points of advantages")
    service_life = models.CharField(max_length=50, blank=True, help_text="e.g. '50 years'")
    price_impact = models.CharField(max_length=50, blank=True, choices=[('Low', 'Low'), ('Medium', 'Medium'), ('High', 'High')])
    price_per_unit = models.DecimalField(max_digits=10, decimal_places=2, help_text="Price per unit (e.g. per sqm)")
    unit = models.CharField(max_length=20, default='sqm', help_text="Unit of measurement (e.g. sqm, m3, pcs)")
    image = models.ImageField(upload_to='materials/', blank=True, null=True)

    def __str__(self):
        return f"{self.name} ({self.category.name})"

class Project(models.Model):
    PROJECT_TYPES = [
        ('house', 'House'),
        ('apartment', 'Apartment'),
        ('commercial', 'Commercial'),
    ]

    title = models.CharField(max_length=200)
    description = models.TextField()
    price = models.DecimalField(max_digits=12, decimal_places=2, help_text="Price in local currency")
    base_price = models.DecimalField(max_digits=12, decimal_places=2, default=0, help_text="Base price for calculation")
    area = models.FloatField(help_text="Area in square meters")
    floors = models.PositiveIntegerField(default=1)
    bedrooms = models.PositiveIntegerField()
    rooms = models.PositiveIntegerField(default=1)
    image = models.ImageField(upload_to='projects/', blank=True, null=True)
    plan_2d = models.ImageField(upload_to='projects/plans/', blank=True, null=True)
    model_3d_url = models.URLField(blank=True, null=True, help_text="Link to external 3D model viewer")
    category = models.ForeignKey(Category, related_name='projects', on_delete=models.CASCADE)
    style = models.ForeignKey(ProjectStyle, related_name='projects', on_delete=models.SET_NULL, null=True, blank=True)
    is_popular = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    
    # New fields
    materials = models.TextField(blank=True, help_text="List of materials used")
    construction_timeline = models.CharField(max_length=100, blank=True, help_text="e.g. '4 months'")
    project_type = models.CharField(max_length=20, choices=PROJECT_TYPES, default='house')

    def __str__(self):
        return self.title

class Testimonial(models.Model):
    client_name = models.CharField(max_length=100)
    text = models.TextField()
    rating = models.PositiveIntegerField(default=5)
    created_at = models.DateTimeField(auto_now_add=True)
    
    # New fields
    city = models.CharField(max_length=100, blank=True)
    avatar = models.ImageField(upload_to='testimonials/', blank=True, null=True)

    def __str__(self):
        return f"{self.client_name} - {self.rating}"

class ConstructionStep(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='construction_steps/', blank=True, null=True)
    order = models.PositiveIntegerField(default=0, help_text="Order in the timeline")

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.order}. {self.title}"

class ContactRequest(models.Model):
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True, null=True)
    message = models.TextField(blank=True)
    interest = models.ForeignKey(Project, on_delete=models.SET_NULL, null=True, blank=True, help_text="Project the user is interested in")
    created_at = models.DateTimeField(auto_now_add=True)

class Service(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    icon = models.ImageField(upload_to='services/', blank=True, null=True, help_text="Icon or image representing the service")

    def __str__(self):
        return self.title

class TeamMember(models.Model):
    name = models.CharField(max_length=100)
    role = models.CharField(max_length=100)
    bio = models.TextField(blank=True)
    photo = models.ImageField(upload_to='team/', blank=True, null=True)

    def __str__(self):
        return f"{self.name} - {self.role}"

class ProjectConfiguration(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('contacted', 'Contacted'),
        ('completed', 'Completed'),
    ]

    user_name = models.CharField(max_length=100)
    user_phone = models.CharField(max_length=20)
    user_email = models.EmailField(blank=True, null=True)
    base_project = models.ForeignKey(Project, on_delete=models.CASCADE, related_name='configurations')
    selected_materials = models.ManyToManyField(Material, related_name='configurations')
    total_price = models.DecimalField(max_digits=12, decimal_places=2)
    message = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Config for {self.base_project.title} by {self.user_name}"
