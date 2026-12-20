from django.db import connection
from django.http import JsonResponse


def health(request):
    """Return 200 when the app is up and PostgreSQL answers a trivial query."""
    try:
        with connection.cursor() as cur:
            cur.execute('SELECT 1')
            cur.fetchone()
    except Exception:
        return JsonResponse({'status': 'error', 'database': 'unreachable'}, status=503)
    return JsonResponse({'status': 'ok', 'database': 'connected'})
