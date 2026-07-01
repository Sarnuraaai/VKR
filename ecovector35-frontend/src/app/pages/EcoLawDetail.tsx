import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, FileText, Calendar } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function EcoLawDetail() {
  const { id } = useParams();

  const lawsData: Record<string, any> = {
    '1': {
      title: 'Федеральный закон "Об охране окружающей среды"',
      number: '№ 7-ФЗ от 10.01.2002',
      image: 'https://images.unsplash.com/photo-1597165826924-f0e9fb81762e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnZpcm9ubWVudGFsJTIwbGF3JTIwbGVnaXNsYXRpb258ZW58MXx8fHwxNzcyMTE5ODA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: `
        <h2>Глава I. Общие положения</h2>
        <p>Настоящий Федеральный закон определяет правовые основы государственной политики в области охраны окружающей среды, обеспечивающие сбалансированное решение социально-экономических задач, сохранение благоприятной окружающей среды, биологического разнообразия и природных ресурсов в целях удовлетворения потребностей нынешнего и будущих поколений, укрепления правопорядка в области охраны окружающей среды и обеспечения экологической безопасности.</p>

        <h2>Основные принципы охраны окружающей среды</h2>
        <ul>
          <li>Соблюдение права человека на благоприятную окружающую среду</li>
          <li>Обеспечение благоприятных условий жизнедеятельности человека</li>
          <li>Научно обоснованное сочетание экологических, экономических и социальных интересов</li>
          <li>Охрана, воспроизводство и рациональное использование природных ресурсов</li>
          <li>Ответственность органов государственной власти за обеспечение благоприятной окружающей среды</li>
        </ul>

        <h2>Полномочия государственных органов</h2>
        <p>Закон устанавливает разграничение полномочий между федеральными органами государственной власти, органами государственной власти субъектов Российской Федерации и органами местного самоуправления в сфере отношений, связанных с охраной окружающей среды.</p>

        <h2>Права и обязанности граждан</h2>
        <p>Каждый гражданин имеет право на благоприятную окружающую среду, на ее защиту от негативного воздействия, вызванного хозяйственной и иной деятельностью, чрезвычайными ситуациями природного и техногенного характера, на достоверную информацию о состоянии окружающей среды.</p>
      `,
    },
    '2': {
      title: 'Федеральный закон "Об охране атмосферного воздуха"',
      number: '№ 96-ФЗ от 04.05.1999',
      image: 'https://images.unsplash.com/photo-1695548487486-3649bfc8dd9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnZpcm9ubWVudGFsJTIwbmV3cyUyMGVjb2xvZ3l8ZW58MXx8fHwxNzcyMTE5ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: `
        <h2>Общие положения</h2>
        <p>Настоящий Федеральный закон устанавливает правовые основы охраны атмосферного воздуха и направлен на реализацию конституционных прав граждан на благоприятную окружающую среду и достоверную информацию о ее состоянии.</p>

        <h2>Основные принципы</h2>
        <ul>
          <li>Приоритет охраны жизни и здоровья человека</li>
          <li>Обеспечение благоприятных экологических условий для жизни, труда и отдыха человека</li>
          <li>Недопущение необратимых последствий загрязнения атмосферного воздуха</li>
          <li>Обязательность соблюдения требований законодательства об охране атмосферного воздуха</li>
        </ul>

        <h2>Нормирование качества атмосферного воздуха</h2>
        <p>Устанавливаются нормативы качества атмосферного воздуха, предельно допустимые концентрации загрязняющих веществ в атмосферном воздухе.</p>
      `,
    },
    '3': {
      title: 'Водный кодекс Российской Федерации',
      number: '№ 74-ФЗ от 03.06.2006',
      image: 'https://images.unsplash.com/photo-1602239073646-3d57a1e3ac6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHdhdGVyJTIwZWNvbG9neXxlbnwxfHx8fDE3NzIxMTk4MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: `
        <h2>Водное законодательство</h2>
        <p>Водное законодательство регулирует отношения в области использования и охраны водных объектов в целях обеспечения прав граждан на чистую воду, на благоприятную окружающую среду.</p>

        <h2>Право собственности на водные объекты</h2>
        <p>Водные объекты находятся в федеральной собственности, за исключением случаев, установленных настоящим Кодексом.</p>

        <h2>Охрана водных объектов</h2>
        <p>Охрана водных объектов представляет собой систему мероприятий, направленных на сохранение и восстановление водных объектов, предотвращение их загрязнения, засорения и истощения вод.</p>
      `,
    },
    '4': {
      title: 'Лесной кодекс Российской Федерации',
      number: '№ 200-ФЗ от 04.12.2006',
      image: 'https://images.unsplash.com/photo-1771505234668-cd6674651c61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGZvcmVzdCUyMGVjb2xvZ3l8ZW58MXx8fHwxNzcyMTE5ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: `
        <h2>Лесное законодательство</h2>
        <p>Лесное законодательство регулирует лесные отношения в целях обеспечения рационального и непрерывного использования лесов, их охраны, защиты и воспроизводства.</p>

        <h2>Использование лесов</h2>
        <p>Леса могут использоваться для заготовки древесины, живицы, второстепенных лесных ресурсов, для осуществления видов деятельности в сфере охотничьего хозяйства, для ведения сельского хозяйства и других целей.</p>

        <h2>Охрана и защита лесов</h2>
        <p>Охрана и защита лесов осуществляются с учетом их биологических и региональных особенностей и включают комплекс организационных, правовых и других мер.</p>
      `,
    },
    '5': {
      title: 'Федеральный закон "Об отходах производства и потребления"',
      number: '№ 89-ФЗ от 24.06.1998',
      image: 'https://images.unsplash.com/photo-1637681262973-a516e647e826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWN5Y2xpbmclMjB3YXN0ZSUyMG1hbmFnZW1lbnR8ZW58MXx8fHwxNzcyMDQxNjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: `
        <h2>Основные принципы</h2>
        <p>Настоящий Федеральный закон определяет правовые основы обращения с отходами производства и потребления в целях предотвращения их вредного воздействия на здоровье человека и окружающую среду.</p>

        <h2>Классификация отходов</h2>
        <p>Отходы в зависимости от степени негативного воздействия на окружающую среду подразделяются на пять классов опасности.</p>

        <h2>Требования к обращению с отходами</h2>
        <p>Деятельность по обращению с отходами должна осуществляться в соответствии с требованиями законодательства, включая требования к сбору, накоплению, транспортированию, обработке, утилизации и размещению отходов.</p>
      `,
    },
    '6': {
      title: 'Федеральный закон "О животном мире"',
      number: '№ 52-ФЗ от 24.04.1995',
      image: 'https://images.unsplash.com/photo-1695548487486-3649bfc8dd9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnZpcm9ubWVudGFsJTIwbmV3cyUyMGVjb2xvZ3l8ZW58MXx8fHwxNzcyMTE5ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: `
        <h2>Основные положения</h2>
        <p>Животный мир является достоянием народов Российской Федерации, неотъемлемым элементом природной среды и биологического разнообразия Земли.</p>

        <h2>Охрана животного мира</h2>
        <p>Охрана животного мира представляет собой деятельность, направленную на сохранение биологического разнообразия, обеспечение устойчивого существования животного мира.</p>
      `,
    },
    '7': {
      title: 'Федеральный закон "Об особо охраняемых природных территориях"',
      number: '№ 33-ФЗ от 14.03.1995',
      image: 'https://images.unsplash.com/photo-1771505234668-cd6674651c61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGZvcmVzdCUyMGVjb2xvZ3l8ZW58MXx8fHwxNzcyMTE5ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: `
        <h2>Категории особо охраняемых природных территорий</h2>
        <p>К особо охраняемым природным территориям относятся: государственные природные заповедники, национальные парки, природные парки, государственные природные заказники, памятники природы, дендрологические парки и ботанические сады.</p>

        <h2>Режим особой охраны</h2>
        <p>На территориях государственных природных заповедников запрещается любая деятельность, противоречащая задачам государственного природного заповедника.</p>
      `,
    },
    '8': {
      title: 'Федеральный закон "Об экологической экспертизе"',
      number: '№ 174-ФЗ от 23.11.1995',
      image: 'https://images.unsplash.com/photo-1597165826924-f0e9fb81762e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnZpcm9ubWVudGFsJTIwbGF3JTIwbGVnaXNsYXRpb258ZW58MXx8fHwxNzcyMTE5ODA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: `
        <h2>Цели экологической экспертизы</h2>
        <p>Экологическая экспертиза проводится в целях установления соответствия документов и (или) документации требованиям экологического законодательства.</p>

        <h2>Виды экологической экспертизы</h2>
        <p>В Российской Федерации осуществляется государственная экологическая экспертиза и общественн��я экологическая экспертиза.</p>
      `,
    },
    '9': {
      title: 'Федеральный закон "О санитарно-эпидемиологическом благополучии населения"',
      number: '№ 52-ФЗ от 30.03.1999',
      image: 'https://images.unsplash.com/photo-1602239073646-3d57a1e3ac6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHdhdGVyJTIwZWNvbG9neXxlbnwxfHx8fDE3NzIxMTk4MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: `
        <h2>Санитарно-эпидемиологическое благополучие</h2>
        <p>Санитарно-эпидемиологическое благополучие населения обеспечивается посредством выполнения санитарно-противоэпидемических мероприятий.</p>

        <h2>Санитарные правила</h2>
        <p>Санитарные правила устанавливают гигиенические и эпидемиологические требования к факторам среды обитания человека.</p>
      `,
    },
    '10': {
      title: 'Федеральный закон "О радиационной безопасности населения"',
      number: '№ 3-ФЗ от 09.01.1996',
      image: 'https://images.unsplash.com/photo-1628206554160-63e8c921e398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW5ld2FibGUlMjBlbmVyZ3klMjBzb2xhcnxlbnwxfHx8fDE3NzIwMzA1OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      content: `
        <h2>Основные принципы радиационной безопасности</h2>
        <p>Обеспечение радиационной безопасности населения основывается на принципах нормирования, обоснования и оптимизации.</p>

        <h2>Требования к ограничению облучения</h2>
        <p>Не допускается необоснованное облучение граждан. Устанавливаются основные дозовые пределы и допустимые уровни облучения.</p>
      `,
    },
  };

  const law = lawsData[id || '1'];

  if (!law) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-center text-gray-600">Закон не найден</p>
        <Link to="/ecolaws" className="text-green-600 hover:text-green-700 flex items-center justify-center gap-2 mt-4">
          <ArrowLeft className="w-4 h-4" />
          Вернуться к списку законов
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        to="/ecolaws"
        className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Назад к законодательству
      </Link>

      <article>
        <div className="mb-6">
          <p className="text-green-600 mb-2">{law.number}</p>
          <h1 className="text-4xl md:text-5xl text-gray-900">
            {law.title}
          </h1>
        </div>

        {/* <div className="rounded-2xl overflow-hidden mb-8">
          <ImageWithFallback
            src={law.image}
            alt={law.title}
            className="w-full h-96 object-cover"
          />
        </div> */}

        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: law.content }}
          style={{
            lineHeight: '1.8',
          }}
        />

        <div className="mt-8 p-6 bg-green-50 rounded-xl">
          <div className="flex items-start gap-3">
            <FileText className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg text-gray-900 mb-2">Полный текст документа</h3>
              <p className="text-gray-600 text-sm">
                Полный текст закона доступен на официальном портале правовой информации
                www.pravo.gov.ru
              </p>
            </div>
          </div>
        </div>
      </article>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <Link
          to="/ecolaws"
          className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Вернуться к списку законов
        </Link>
      </div>
    </div>
  );
}
