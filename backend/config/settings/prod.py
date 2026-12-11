import os
from .base import *  # noqa: F403,F401
from .base import env_bool

DEBUG = False

if SECRET_KEY == 'dev-insecure-nova-technologies-secret-key-change-in-production':  # noqa: F405
    raise RuntimeError('DJANGO_SECRET_KEY must be set in production.')

SESSION_COOKIE_SECURE = env_bool('SESSION_COOKIE_SECURE', True)
CSRF_COOKIE_SECURE = env_bool('CSRF_COOKIE_SECURE', True)
SECURE_BROWSER_XSS_FILTER = True
SECURE_SSL_REDIRECT = env_bool('SECURE_SSL_REDIRECT', True)
SECURE_HSTS_SECONDS = int(os.environ.get('SECURE_HSTS_SECONDS', '31536000'))
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True
SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
