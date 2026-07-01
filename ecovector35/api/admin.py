from django.contrib import admin
from .models import Article, EcoLaw, MapMarker, FeedbackRequest, SiteSettings, VolunteerEvent

@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ('title', 'author', 'created_at')
    search_fields = ('title', 'content')
    list_filter = ('created_at',)

@admin.register(EcoLaw)
class EcoLawAdmin(admin.ModelAdmin):
    list_display = ('title', 'number', 'date', 'law_type')
    list_filter = ('law_type',)
    search_fields = ('title', 'number')

@admin.register(MapMarker)
class MapMarkerAdmin(admin.ModelAdmin):
    list_display = ('name', 'marker_type', 'address')
    list_filter = ('marker_type',)
    search_fields = ('name', 'address')

@admin.register(FeedbackRequest)
class FeedbackRequestAdmin(admin.ModelAdmin):
    list_display = ('subject', 'request_type', 'contact', 'created_at', 'is_processed')
    list_filter = ('request_type', 'is_processed')
    readonly_fields = ('created_at',)

@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()

@admin.register(VolunteerEvent)
class VolunteerEventAdmin(admin.ModelAdmin):
    list_display = ('title', 'organization', 'dates', 'order')
    search_fields = ('title', 'organization')
    ordering = ('order',)