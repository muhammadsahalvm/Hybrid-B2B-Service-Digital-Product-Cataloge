import os
from pathlib import Path
from django.core.wsgi import get_wsgi_application
from dotenv import load_dotenv

project_root = Path(__file__).resolve().parent.parent.parent
env_file = project_root / '.env'
if env_file.exists():
    load_dotenv(env_file)

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.prod')
application = get_wsgi_application()
