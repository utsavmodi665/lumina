from django.db import connection
from django.test import TestCase

from .models import Display


class DatabaseTests(TestCase):
    def test_uses_postgresql(self):
        self.assertEqual(connection.vendor, 'postgresql')

    def test_health_ok(self):
        res = self.client.get('/api/v1/health/')
        self.assertEqual(res.status_code, 200)
        self.assertEqual(res.json()['status'], 'ok')


class FeaturedTests(TestCase):
    def test_returns_only_featured(self):
        Display.objects.create(name='A', category='Indoor', pitch='P2', size='2 x 1 m', is_featured=True)
        Display.objects.create(name='B', category='Outdoor', pitch='P6', size='8 x 4 m', is_featured=False)
        res = self.client.get('/api/v1/products/featured/')
        self.assertEqual(res.status_code, 200)
        self.assertEqual([d['name'] for d in res.json()], ['A'])
