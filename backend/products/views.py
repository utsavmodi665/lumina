from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Display
from .serializers import DisplaySerializer


@api_view(['GET'])
def featured(request):
    qs = Display.objects.filter(is_featured=True)[:12]
    return Response(DisplaySerializer(qs, many=True).data)
