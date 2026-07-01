from django.urls import path
from . import views

urlpatterns = [
    path('articles/', views.ArticleListView.as_view()),
    path('articles/<int:pk>/', views.ArticleDetailView.as_view()),
    path('laws/', views.EcoLawListView.as_view()),
    path('map-markers/', views.MapMarkerListView.as_view()),
    path('recent-activity/', views.RecentActivityView.as_view()),
    path('feedback/', views.FeedbackRequestCreateView.as_view()),
    path('settings/', views.SiteSettingsView.as_view()),
    path('volunteer-events/', views.VolunteerEventListView.as_view()),
]