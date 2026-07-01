from django.shortcuts import render

from rest_framework import generics, status, parsers
from rest_framework.response import Response
from rest_framework.views import APIView
from django.core.mail import send_mail
from django.core.mail import EmailMessage
from django.conf import settings
from .models import Article, EcoLaw, MapMarker, FeedbackRequest, SiteSettings, VolunteerEvent
from .serializers import (
    ArticleListSerializer, ArticleDetailSerializer,
    EcoLawSerializer, MapMarkerSerializer,
    FeedbackRequestSerializer, SiteSettingsSerializer,
    VolunteerEventSerializer
)


class ArticleListView(generics.ListAPIView):
    """Список всех статей"""
    queryset = Article.objects.all()
    serializer_class = ArticleListSerializer

    def get_serializer_context(self):
        return {'request': self.request}


class ArticleDetailView(generics.RetrieveAPIView):
    """Одна статья по id"""
    queryset = Article.objects.all()
    serializer_class = ArticleDetailSerializer

    def get_serializer_context(self):
        return {'request': self.request}


class EcoLawListView(generics.ListAPIView):
    """Список всех законов"""
    queryset = EcoLaw.objects.all()
    serializer_class = EcoLawSerializer


class MapMarkerListView(generics.ListAPIView):
    """Все точки на карте"""
    queryset = MapMarker.objects.all()
    serializer_class = MapMarkerSerializer

class SiteSettingsView(APIView):
    """Контактная информация для подвала"""
    def get(self, request):
        obj = SiteSettings.objects.first()
        if obj:
            return Response(SiteSettingsSerializer(obj).data)
        return Response({})


class VolunteerEventListView(generics.ListAPIView):
    queryset = VolunteerEvent.objects.all()
    serializer_class = VolunteerEventSerializer


class RecentActivityView(APIView):
    """
    Лента последних изменений для главной страницы.
    Возвращает 4 последних события: новые/обновлённые статьи и законы.
    """
    def get(self, request):
        articles = Article.objects.order_by('-updated_at')[:4]
        laws = EcoLaw.objects.order_by('-updated_at')[:4]

        activity = []

        for a in articles:
            activity.append({
                'type': 'article',
                'type_label': 'Статья',
                'id': a.id,
                'title': a.title,
                'excerpt': a.excerpt,
                'date': a.updated_at,
                'cover_image': request.build_absolute_uri(a.cover_image.url) if a.cover_image else None,
            })

        for law in laws:
            activity.append({
                'type': 'law',
                'type_label': 'Закон',
                'id': law.id,
                'title': law.title,
                'excerpt': f'{law.get_law_type_display()} · {law.number}',
                'date': law.updated_at,
                'cover_image': None,
            })

        activity.sort(key=lambda x: x['date'], reverse=True)
        activity = activity[:4]

        for item in activity:
            item['date'] = item['date'].isoformat()

        return Response(activity)


class FeedbackRequestCreateView(generics.CreateAPIView):
    serializer_class = FeedbackRequestSerializer
    parser_classes = [parsers.MultiPartParser, parsers.FormParser]

    def perform_create(self, serializer):
        instance = serializer.save()

        try:
            email = EmailMessage(
                subject=f'[ЭкоВектор35] {instance.get_request_type_display()}: {instance.subject}',
                body=(
                    f'Тип заявки: {instance.get_request_type_display()}\n'
                    f'Тема: {instance.subject}\n\n'
                    f'Сообщение:\n{instance.message}\n\n'
                    f'Контакт: {instance.contact}'
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                to=[settings.ADMIN_EMAIL],
            )
            if instance.attachment:
                email.attach_file(instance.attachment.path)
            email.send(fail_silently=False)
        except Exception as e:
            print(f'Ошибка отправки письма: {e}')