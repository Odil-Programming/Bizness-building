import os
import django

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from api.models import Category, Project, MaterialCategory, Material

def run():
    print("Populating data...")

    # 1. Categories
    house, _ = Category.objects.get_or_create(name='House', slug='house')
    apartment, _ = Category.objects.get_or_create(name='Apartment', slug='apartment')
    
    # 2. Material Categories
    found_cat, _ = MaterialCategory.objects.get_or_create(name='Foundation', slug='foundation')
    wall_cat, _ = MaterialCategory.objects.get_or_create(name='Walls', slug='walls')
    roof_cat, _ = MaterialCategory.objects.get_or_create(name='Roof', slug='roof')
    facade_cat, _ = MaterialCategory.objects.get_or_create(name='Facade', slug='facade')

    # 3. Materials
    # Foundation
    Material.objects.get_or_create(
        category=found_cat, name='Strip Foundation',
        defaults={
            'description': 'Traditional concrete strip foundation.',
            'advantages': 'Durable, reliable, suitable for most soils.',
            'service_life': '100+ years',
            'price_impact': 'Medium',
            'price_per_unit': 5000,
            'unit': 'm3'
        }
    )
    Material.objects.get_or_create(
        category=found_cat, name='Pile Foundation',
        defaults={
            'description': 'Screw piles or bored piles.',
            'advantages': 'Fast installation, suitable for uneven terrain.',
            'service_life': '50-80 years',
            'price_impact': 'Low',
            'price_per_unit': 3000,
            'unit': 'pcs'
        }
    )

    # Walls
    Material.objects.get_or_create(
        category=wall_cat, name='Brick',
        defaults={
            'description': 'Classic ceramic brick.',
            'advantages': 'High strength, excellent sound insulation.',
            'service_life': '150 years',
            'price_impact': 'High',
            'price_per_unit': 12000,
            'unit': 'm3'
        }
    )
    Material.objects.get_or_create(
        category=wall_cat, name='Gas Concrete',
        defaults={
            'description': 'Aerated concrete blocks.',
            'advantages': 'Good thermal insulation, easy to work with.',
            'service_life': '80 years',
            'price_impact': 'Medium',
            'price_per_unit': 8000,
            'unit': 'm3'
        }
    )

    # Roof
    Material.objects.get_or_create(
        category=roof_cat, name='Metal Tile',
        defaults={
            'description': 'Steel sheets with polymer coating.',
            'advantages': 'Lightweight, variety of colors.',
            'service_life': '30-50 years',
            'price_impact': 'Low',
            'price_per_unit': 800,
            'unit': 'sqm'
        }
    )
    Material.objects.get_or_create(
        category=roof_cat, name='Ceramic Tile',
        defaults={
            'description': 'Natural clay tiles.',
            'advantages': 'Prestige, natural look, longevity.',
            'service_life': '100 years',
            'price_impact': 'High',
            'price_per_unit': 2500,
            'unit': 'sqm'
        }
    )

    # 4. Projects (Update existing or create new)
    projects_data = [
        {
            'title': 'Modern Villa',
            'defaults': {
                'description': 'A beautiful modern villa with a pool.',
                'price': 5000000,
                'base_price': 4500000,
                'area': 250.0,
                'floors': 2,
                'bedrooms': 4,
                'rooms': 6,
                'category': house,
                'is_popular': True
            }
        },
        {
            'title': 'Eco Cottage',
            'defaults': {
                'description': 'Small eco-friendly wooden cottage.',
                'price': 1200000,
                'base_price': 1000000,
                'area': 60.0,
                'floors': 1,
                'bedrooms': 1,
                'rooms': 2,
                'category': house,
                'is_popular': False
            }
        },
        {
            'title': 'Townhouse Alpha',
            'defaults': {
                'description': 'Modern townhouse for a young family.',
                'price': 3500000,
                'base_price': 3000000,
                'area': 120.0,
                'floors': 2,
                'bedrooms': 3,
                'rooms': 4,
                'category': house,
                'is_popular': True
            }
        }
    ]

    for p_data in projects_data:
        Project.objects.update_or_create(
            title=p_data['title'],
            defaults=p_data['defaults']
        )

    print("Data population complete!")

if __name__ == '__main__':
    run()
