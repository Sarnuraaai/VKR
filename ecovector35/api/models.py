from django.db import models
from django_ckeditor_5.fields import CKEditor5Field

class Article(models.Model):
    title = models.CharField('Заголовок', max_length=300)
    excerpt = models.TextField('Краткое описание')
    content = CKEditor5Field('Содержание', config_name='default')
    cover_image = models.ImageField(
        'Обложка статьи', upload_to='articles/covers/', blank=True, null=True
    )
    author = models.CharField('Автор', max_length=100, default='Редакция')
    created_at = models.DateTimeField('Дата публикации', auto_now_add=True)
    updated_at = models.DateTimeField('Дата обновления', auto_now=True)

    class Meta:
        verbose_name = 'Статья'
        verbose_name_plural = 'Статьи'
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class EcoLaw(models.Model):
    LAW_TYPES = [
        ('federal', 'Федеральный'),
        ('regional', 'Региональный'),
    ]
    title = models.CharField('Название', max_length=500)
    number = models.CharField('Номер', max_length=100)
    date = models.DateField('Дата принятия')
    law_type = models.CharField('Тип', max_length=10, choices=LAW_TYPES)
    url = models.URLField('Ссылка на документ')
    created_at = models.DateTimeField('Добавлен', auto_now_add=True)
    updated_at = models.DateTimeField('Обновлён', auto_now=True)

    class Meta:
        verbose_name = 'Закон'
        verbose_name_plural = 'Законы'
        ordering = ['law_type', 'date']

    def __str__(self):
        return self.title


class MapMarker(models.Model):
    MARKER_TYPES = [
        ('organization', 'Организация'),
        ('recycling', 'Пункт сбора вторсырья'),
    ]
    name = models.CharField('Название', max_length=300)
    marker_type = models.CharField('Тип', max_length=20, choices=MARKER_TYPES)
    address = models.CharField('Адрес', max_length=300)
    description = models.TextField('Описание', blank=True)
    url = models.URLField('Ссылка', blank=True)
    latitude = models.DecimalField('Широта', max_digits=9, decimal_places=6)
    longitude = models.DecimalField('Долгота', max_digits=9, decimal_places=6)

    class Meta:
        verbose_name = 'Точка на карте'
        verbose_name_plural = 'Точки на карте'

    def __str__(self):
        return self.name


class FeedbackRequest(models.Model):
    REQUEST_TYPES = [
        ('article', 'Предложить статью'),
        ('organization', 'Предложить организацию'),
    ]
    request_type = models.CharField('Тип заявки', max_length=20, choices=REQUEST_TYPES)
    subject = models.CharField('Тема', max_length=300)
    message = models.TextField('Сообщение')
    contact = models.CharField('Контакт для связи', max_length=200)
    created_at = models.DateTimeField('Получена', auto_now_add=True)
    is_processed = models.BooleanField('Обработана', default=False)
    attachment = models.FileField(
        'Прикреплённый файл',
        upload_to='feedback/',
        blank=True,
        null=True
)

    class Meta:
        verbose_name = 'Заявка обратной связи'
        verbose_name_plural = 'Заявки обратной связи'
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.get_request_type_display()} — {self.subject}'


class SiteSettings(models.Model):
    email = models.EmailField('Email')
    phone = models.CharField('Телефон', max_length=30)
    address = models.CharField('Адрес организации', max_length=300, blank=True)
    vk_url = models.URLField('ВКонтакте', blank=True)
    telegram_url = models.URLField('Telegram', blank=True)

    class Meta:
        verbose_name = 'Настройки сайта'
        verbose_name_plural = 'Настройки сайта'

    def __str__(self):
        return 'Настройки сайта'

    
class VolunteerEvent(models.Model):
    title = models.CharField('Название', max_length=300)
    organization = models.CharField('Организация', max_length=300)
    project = models.CharField('Проект', max_length=300, blank=True)
    location = models.CharField('Место проведения', max_length=300)
    dates = models.CharField('Даты', max_length=100)
    time = models.CharField('Время', max_length=50)
    contact_name = models.CharField('Контактное лицо', max_length=200)
    contact_role = models.CharField('Должность', max_length=200)
    contact_phone = models.CharField('Телефон', max_length=50)
    contact_email = models.EmailField('Email', blank=True)
    url = models.URLField('Ссылка на добро.ру')
    order = models.PositiveIntegerField('Порядок', default=0)

    class Meta:
        verbose_name = 'Мероприятие'
        verbose_name_plural = 'Волонтёрские мероприятия'
        ordering = ['order']

    def __str__(self):
        return self.title