from rest_framework import serializers
from .models import Article, EcoLaw, MapMarker, FeedbackRequest, SiteSettings, VolunteerEvent


class ArticleListSerializer(serializers.ModelSerializer):
    """Краткая версия — для карточек на главной и в списке статей"""
    cover_image = serializers.SerializerMethodField()

    class Meta:
        model = Article
        fields = ('id', 'title', 'excerpt', 'cover_image', 'author', 'created_at')

    def get_cover_image(self, obj):
        request = self.context.get('request')
        if obj.cover_image and request:
            return request.build_absolute_uri(obj.cover_image.url)
        return None


class ArticleDetailSerializer(serializers.ModelSerializer):
    cover_image = serializers.SerializerMethodField()
    content = serializers.SerializerMethodField()

    class Meta:
        model = Article
        fields = (
            'id', 'title', 'excerpt', 'content',
            'cover_image', 'author', 'created_at', 'updated_at'
        )

    def get_cover_image(self, obj):
        request = self.context.get('request')
        if obj.cover_image and request:
            return request.build_absolute_uri(obj.cover_image.url)
        return None

    def get_content(self, obj):
        """Заменяем относительные пути изображений на абсолютные"""
        request = self.context.get('request')
        content = obj.content
        if request and content:
            base_url = request.build_absolute_uri('/').rstrip('/')
            content = content.replace('src="/media/', f'src="{base_url}/media/')
        return content


class EcoLawSerializer(serializers.ModelSerializer):
    law_type_display = serializers.CharField(source='get_law_type_display', read_only=True)

    class Meta:
        model = EcoLaw
        fields = ('id', 'title', 'number', 'date', 'law_type', 'law_type_display', 'url', 'updated_at')


class MapMarkerSerializer(serializers.ModelSerializer):
    marker_type_display = serializers.CharField(source='get_marker_type_display', read_only=True)

    class Meta:
        model = MapMarker
        fields = ('id', 'name', 'marker_type', 'marker_type_display', 'address', 'description', 'url', 'latitude', 'longitude')


class FeedbackRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = FeedbackRequest
        fields = ('request_type', 'subject', 'message', 'contact', 'attachment')


class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        fields = ('email', 'phone', 'address', 'vk_url', 'telegram_url')


class VolunteerEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = VolunteerEvent
        fields = (
            'id', 'title', 'organization', 'project',
            'location', 'dates', 'time', 'contact_name',
            'contact_role', 'contact_phone', 'contact_email', 'url', 'order'
        )