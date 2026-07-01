import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Calendar as CalendarIcon } from 'lucide-react';
import CalendarImg from '../../assets/calendarImg2.png';

export function Calendar() {
  const events = [
    {
      month: 'Январь',
      items: [
        { date: '11 января', name: 'День заповедников и национальных парков' },
      ],
    },
    {
      month: 'Февраль',
      items: [
        { date: '2 февраля', name: 'Всемирный день водно-болотных угодий' },
        { date: '19 февраля', name: 'Всемирный день защиты морских млекопитающих' },
      ],
    },
    {
      month: 'Март',
      items: [
        { date: '1 марта', name: 'Всемирный день кошек' },
        { date: '14 марта', name: 'Международный день действий против плотин' },
        { date: '20 марта', name: 'День Земли' },
        { date: '21 марта', name: 'Международный день лесов' },
        { date: '22 марта', name: 'Всемирный день воды' },
        { date: '23 марта', name: 'Всемирный метеорологический день' },
      ],
    },
    {
      month: 'Апрель',
      items: [
        { date: '1 апреля', name: 'Международный день птиц' },
        { date: '7 апреля', name: 'Всемирный день охраны здоровья' },
        { date: '15 апреля', name: 'День экологических знаний' },
        { date: '22 апреля', name: 'День Земли' },
      ],
    },
    {
      month: 'Май',
      items: [
        { date: '3 мая', name: 'День Солнца' },
        { date: '12 мая', name: 'День экологического образования' },
        { date: '15 мая', name: 'Международный день климата' },
        { date: '22 мая', name: 'Международный день биологического разнообразия' },
      ],
    },
    {
      month: 'Июнь',
      items: [
        { date: '5 июня', name: 'Всемирный день окружающей среды' },
        { date: '8 июня', name: 'Всемирный день океанов' },
        { date: '17 июня', name: 'Всемирный день по борьбе с опустыниванием' },
      ],
    },
    {
      month: 'Июль',
      items: [
        { date: '11 июля', name: 'Международный день народонаселения' },
      ],
    },
    {
      month: 'Август',
      items: [
        { date: '6 августа', name: 'Всемирный день борьбы за запрещение ядерного оружия' },
        { date: '16 августа', name: 'Международный день бездомных животных' },
      ],
    },
    {
      month: 'Сентябрь',
      items: [
        { date: '9 сентября', name: 'Всемирный день красоты' },
        { date: '15 сентября', name: 'День рождения Гринпис' },
        { date: '16 сентября', name: 'Международный день охраны озонового слоя' },
        { date: '21 сентября', name: 'Международный день мира' },
        { date: '22 сентября', name: 'Всемирный день без автомобиля' },
        { date: '27 сентября', name: 'Всемирный день туризма' },
      ],
    },
    {
      month: 'Октябрь',
      items: [
        { date: '4 октября', name: 'Всемирный день защиты животных' },
        { date: '6 октября', name: 'Всемирный день охраны мест обитания' },
        { date: '14 октября', name: 'День работников заповедного дела' },
      ],
    },
    {
      month: 'Ноябрь',
      items: [
        { date: '6 ноября', name: 'Международный день предотвращения эксплуатации окружающей среды' },
        { date: '12 ноября', name: 'Синичкин день' },
        { date: '15 ноября', name: 'День вторичной переработки' },
        { date: '29 ноября', name: 'День создания Всероссийского общества охраны природы' },
      ],
    },
    {
      month: 'Декабрь',
      items: [
        { date: '3 декабря', name: 'Международный день борьбы с пестицидами' },
        { date: '5 декабря', name: 'Международный день добровольцев' },
        { date: '10 декабря', name: 'Международный день акций за принятие Декларации прав животных' },
        { date: '11 декабря', name: 'Международный день гор' },
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header with Image */}
      <div className="mb-12">
        <div className="bg-green-50 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="p-8 lg:p-12">
              <div className="flex items-center gap-3 mb-6">
                <CalendarIcon className="w-10 h-10 text-green-600" />
                <h1 className="text-4xl text-gray-900">Экологический календарь</h1>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                Информационный ресурс содержит даты различных праздников, связанных с природой и экологией, ежегодно отмечаемых в России и в мире
              </p>
            </div>
            <div className="h-80 lg:h-96">
              <ImageWithFallback
                src={CalendarImg}
                alt="Экологический календарь"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Events by Month */}
      <div className="space-y-8">
        {events.map((monthData, index) => (
          <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 md:p-8">
            <h2 className="text-2xl text-gray-900 mb-6 pb-4 border-b border-gray-200">
              {monthData.month}
            </h2>
            <div className="space-y-4">
              {monthData.items.map((event, eventIndex) => (
                <div
                  key={eventIndex}
                  className="flex gap-6 items-start hover:bg-green-50 p-4 rounded-lg transition-colors"
                >
                  <div className="flex-shrink-0 w-32 text-green-600">
                    {event.date}
                  </div>
                  <div className="flex-1 text-gray-900">
                    {event.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
