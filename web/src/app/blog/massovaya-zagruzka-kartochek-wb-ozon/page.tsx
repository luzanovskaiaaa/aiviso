import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Массовая загрузка карточек на WB и Ozon — Aiviso",
  description:
    "Как загрузить 100+ карточек товаров за один день через Excel-шаблоны на Wildberries и Ozon. Пошаговая инструкция, типичные ошибки и чек-лист из 18 пунктов.",
  keywords: [
    "массовая загрузка карточек wildberries",
    "загрузка товаров ozon excel",
    "шаблон загрузки wildberries",
    "массовое создание карточек маркетплейс",
    "загрузить 100 товаров wildberries",
    "контент-менеджер маркетплейс",
    "автозагрузка карточек ozon",
    "excel шаблон ozon wildberries",
  ],
  alternates: { canonical: "/blog/massovaya-zagruzka-kartochek-wb-ozon" },
  openGraph: {
    title: "Массовая загрузка карточек на WB и Ozon за один день",
    description:
      "Excel-шаблоны, API, типичные ошибки и чек-лист из 18 пунктов для быстрой загрузки большого каталога на Wildberries и Ozon.",
    url: "/blog/massovaya-zagruzka-kartochek-wb-ozon",
    type: "article",
    locale: "ru_RU",
  },
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Массовая загрузка карточек товаров на WB и Ozon: пошаговый гайд",
  description:
    "Как загрузить 100+ карточек товаров за один день на Wildberries и Ozon. Excel-шаблоны, API, типичные ошибки и чек-лист.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-04",
  dateModified: "2026-12-04",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/massovaya-zagruzka-kartochek-wb-ozon",
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Массовая загрузка карточек",
      item: "https://aiviso.ru/blog/massovaya-zagruzka-kartochek-wb-ozon",
    },
  ],
};

const styles = {
  h2: { fontSize: 24, fontWeight: 700, margin: "40px 0 12px", lineHeight: 1.3 } as React.CSSProperties,
  h3: { fontSize: 19, fontWeight: 600, margin: "24px 0 10px" } as React.CSSProperties,
  p: { margin: "10px 0" } as React.CSSProperties,
  ul: { paddingLeft: 24, margin: "8px 0" } as React.CSSProperties,
  ol: { paddingLeft: 24, margin: "8px 0" } as React.CSSProperties,
  li: { margin: "6px 0" } as React.CSSProperties,
  table: { width: "100%", borderCollapse: "collapse" as const, fontSize: 14, margin: "16px 0" },
  th: { padding: "10px 12px", border: "1px solid #e5e7eb", textAlign: "left" as const, background: "#f9fafb" },
  td: { padding: "10px 12px", border: "1px solid #e5e7eb" },
  tdAccent: { padding: "10px 12px", border: "1px solid #ddd6fe", background: "#f5f3ff" },
};

export default function MassovayaZagruzka() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_JSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }} />
      <article
        style={{
          maxWidth: 760,
          margin: "0 auto",
          padding: "48px 20px 80px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#1f2937",
          lineHeight: 1.75,
          fontSize: 16,
        }}
      >
        <nav aria-label="Хлебные крошки" style={{ fontSize: 13, color: "#6b7280", marginBottom: 16 }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>
            Главная
          </Link>
          {" → "}
          <Link href="/blog" style={{ color: "inherit", textDecoration: "none" }}>
            Блог
          </Link>
          {" → "}
          <span style={{ color: "#1f2937" }}>Массовая загрузка карточек</span>
        </nav>

        <h1
          style={{
            fontSize: "clamp(28px, 6vw, 44px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            margin: "8px 0 12px",
            lineHeight: 1.15,
          }}
        >
          Массовая загрузка карточек на Wildberries и Ozon: как залить 100 товаров за один день
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>4 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Когда каталог вырастает до 50–200 артикулов, создавать карточки по одной — это потеря двух недель и
          нескольких бессонных ночей. Excel-шаблоны на WB и Ozon позволяют загрузить сотни товаров за день, но
          у этого инструмента есть свои ловушки. Разберём весь процесс с конкретными шагами.
        </p>

        <h2 style={styles.h2}>Когда массовая загрузка действительно нужна</h2>
        <p style={styles.p}>
          Если у вас 5–10 артикулов — ручное создание карточек оправдано. Вы уделите каждой карточке
          максимум внимания, подберёте лучшие фото и тщательно пропишете характеристики.
        </p>
        <p style={styles.p}>
          Массовая загрузка становится необходимой, если:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>вы выходите на новый маркетплейс и переносите уже готовый каталог;</li>
          <li style={styles.li}>расширяете ассортимент сразу на 30+ позиций (сезонный запуск, новая коллекция);</li>
          <li style={styles.li}>регулярно обновляете характеристики или цены по всему каталогу;</li>
          <li style={styles.li}>работаете сразу на нескольких площадках и нужна единая база данных товаров.</li>
        </ul>
        <p style={styles.p}>
          Один наш клиент из категории «Бытовая химия» в январе 2026 года вышел на Wildberries с каталогом
          из 143 позиций. Ручное создание заняло бы 3–4 недели. Через Excel-шаблон с заранее подготовленными
          данными весь каталог был загружен за 2 рабочих дня, карточки прошли модерацию с первой попытки.
        </p>

        <h2 style={styles.h2}>Массовая загрузка на Wildberries: пошаговый порядок</h2>
        <p style={styles.p}>
          WB поддерживает два способа массовой загрузки: через Excel-шаблон в личном кабинете и через API
          (только для продавцов с подключённым решением).
        </p>

        <h3 style={styles.h3}>Шаг 1. Скачайте актуальный шаблон</h3>
        <p style={styles.p}>
          В ЛК Wildberries → «Товары» → «Загрузить товары» → «Скачать шаблон». Шаблоны категорийные:
          для одежды, электроники, косметики — разные файлы. Не используйте старые шаблоны,
          скачанные 2–3 месяца назад: WB регулярно добавляет обязательные поля, и старый файл
          вернёт ошибку при загрузке.
        </p>

        <h3 style={styles.h3}>Шаг 2. Заполните обязательные поля</h3>
        <p style={styles.p}>
          Минимальный набор для прохождения модерации на WB:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Артикул продавца</strong> — уникальный код вашей системы, только латиница и цифры;</li>
          <li style={styles.li}><strong>Наименование</strong> — по формуле: Тип + Бренд + Ключевое слово + Характеристика;</li>
          <li style={styles.li}><strong>Бренд</strong> — зарегистрированный или «Нет бренда»;</li>
          <li style={styles.li}><strong>Страна производства</strong>;</li>
          <li style={styles.li}><strong>Комплектация</strong>;</li>
          <li style={styles.li}><strong>Категорийные атрибуты</strong> — от 8 до 23 в зависимости от категории.</li>
        </ul>
        <p style={styles.p}>
          Описание не обязательно для прохождения модерации, но критично для SEO. Добавляйте его сразу —
          иначе потом придётся обновлять каждую карточку вручную или снова через шаблон.
        </p>

        <h3 style={styles.h3}>Шаг 3. Загрузите шаблон и дождитесь обработки</h3>
        <p style={styles.p}>
          WB обрабатывает загруженный файл от 15 минут до 4 часов в зависимости от объёма и загрузки
          серверов. Статус обработки — в разделе «История загрузок». При ошибках система выдаёт построчный
          отчёт: какая строка не прошла и почему.
        </p>
        <p style={styles.p}>
          Самые частые причины ошибок: неверное значение атрибута (например, цвет должен быть из
          справочника WB, а не произвольным текстом), неправильный формат артикула, дублирование артикулов.
        </p>

        <h3 style={styles.h3}>Шаг 4. Добавьте фото отдельно</h3>
        <p style={styles.p}>
          Шаблон создаёт карточки без фото. После успешной загрузки нужно прикрепить изображения через
          интерфейс или API. На большом каталоге это отдельный этап — планируйте его заранее.
        </p>

        <h2 style={styles.h2}>Массовая загрузка на Ozon: шаблон и API</h2>
        <p style={styles.p}>
          На Ozon механика схожая, но есть важные отличия.
        </p>

        <h3 style={styles.h3}>Excel-шаблон Ozon</h3>
        <p style={styles.p}>
          В ЛК Ozon → «Товары и цены» → «Загрузить товары» → «Скачать шаблон». Ozon также использует
          категорийные шаблоны. Особенность: Ozon позволяет загрузить ссылки на фото прямо в шаблоне,
          без отдельного этапа. Это экономит время при работе с уже готовыми фото на хостинге.
        </p>
        <p style={styles.p}>
          Формат ссылок — прямые URL на JPEG или PNG, доступные без авторизации. Если фото за
          авторизацией или на Google Диске с ограниченным доступом — Ozon их не подтянет.
        </p>

        <h3 style={styles.h3}>API Ozon: для тех кто работает с большими объёмами</h3>
        <p style={styles.p}>
          Если ваш каталог обновляется регулярно — Ozon Seller API позволяет автоматизировать всё:
          создание карточек, обновление цен, остатков, характеристик. Порог входа — наличие разработчика
          или готового интеграционного решения (МойСклад, 1С, RetailCRM).
        </p>
        <p style={styles.p}>
          Для малого бизнеса без разработчика API — избыточен. Excel-шаблон справляется с 95% задач.
        </p>

        <h2 style={styles.h2}>Сравнение возможностей массовой загрузки</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Параметр</th>
              <th style={styles.th}>Wildberries (Excel)</th>
              <th style={styles.th}>Ozon (Excel)</th>
              <th style={styles.th}>Ozon (API)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Фото в шаблоне</td>
              <td style={styles.td}>Нет (отдельно)</td>
              <td style={styles.tdAccent}><strong>Да (URL)</strong></td>
              <td style={styles.tdAccent}><strong>Да</strong></td>
            </tr>
            <tr>
              <td style={styles.td}>Описание в шаблоне</td>
              <td style={styles.td}>Да</td>
              <td style={styles.td}>Да</td>
              <td style={styles.td}>Да</td>
            </tr>
            <tr>
              <td style={styles.td}>Скорость обработки</td>
              <td style={styles.td}>15 мин — 4 ч</td>
              <td style={styles.td}>10 мин — 2 ч</td>
              <td style={styles.td}>Мгновенно</td>
            </tr>
            <tr>
              <td style={styles.td}>Порог входа</td>
              <td style={styles.td}>Низкий</td>
              <td style={styles.td}>Низкий</td>
              <td style={styles.td}>Высокий (разработчик)</td>
            </tr>
            <tr>
              <td style={styles.td}>Максимум строк за загрузку</td>
              <td style={styles.td}>~5 000</td>
              <td style={styles.td}>~5 000</td>
              <td style={styles.td}>Не ограничено</td>
            </tr>
          </tbody>
        </table>

        <h2 style={styles.h2}>Типичные ошибки при массовой загрузке</h2>
        <p style={styles.p}>
          Опыт работы с каталогами наших клиентов показывает: 7 из 10 первых попыток массовой загрузки
          заканчиваются частичными ошибками. Вот что происходит чаще всего.
        </p>

        <h3 style={styles.h3}>1. Произвольные значения вместо справочника</h3>
        <p style={styles.p}>
          WB и Ozon используют закрытые справочники для атрибутов: цвет, материал, пол, сезон.
          Написать «тёмно-синий» вместо «Тёмно-синий» из справочника — и строка вернётся с ошибкой.
          Перед заполнением шаблона скачайте справочники значений: они лежат на отдельных листах
          Excel-файла.
        </p>

        <h3 style={styles.h3}>2. Одинаковые артикулы в разных категориях</h3>
        <p style={styles.p}>
          Если вы уже продаёте товары и загружаете новые — система проверяет уникальность артикулов
          по всей базе. Используйте префиксы по категориям: <code>SHOES-001</code>, <code>BAGS-001</code>,
          чтобы исключить коллизии.
        </p>

        <h3 style={styles.h3}>3. Строка без обязательного атрибута</h3>
        <p style={styles.p}>
          Набор обязательных полей отличается по категориям и может меняться. WB и Ozon периодически
          добавляют поля без отдельного уведомления. Проверяйте актуальный перечень обязательных
          атрибутов в документации площадки перед каждой крупной загрузкой.
        </p>

        <h3 style={styles.h3}>4. Фото не в том размере</h3>
        <p style={styles.p}>
          WB и Ozon требуют <Link href="/blog/razmery-foto-marketpleysov" style={{ color: "#7c3aed" }}>конкретных размеров фото</Link>.
          Для обеих площадок актуален формат 900×1200 (соотношение 3:4). Если вы загружаете квадрат
          1000×1000 для Ozon — это устаревший стандарт. Карточка пройдёт модерацию, но будет обрезана
          и потеряет площадь в листинге.
        </p>

        <h3 style={styles.h3}>5. Описание на 100 символов вместо 1 000+</h3>
        <p style={styles.p}>
          Формально — прошло. Фактически — потеря позиций в поиске. При массовой загрузке соблазн
          написать минимум велик. Инвестируйте время в подготовку описаний заранее — по шаблону
          с ключевыми словами для каждой категории.
        </p>

        <h2 style={styles.h2}>Как подготовить фото для массовой загрузки</h2>
        <p style={styles.p}>
          Массовая загрузка карточек часто упирается не в заполнение шаблона, а в отсутствие
          готовых фото. Студийная съёмка 100 товаров — это 2–4 недели и 150 000–500 000 ₽.
        </p>
        <p style={styles.p}>
          Наш подход для массового старта:
        </p>
        <ol style={styles.ol}>
          <li style={styles.li}>
            <strong>Снимите исходник на белом фоне</strong> — телефон плюс лайтбокс (1 500–3 000 ₽).
            Это даёт чистое предметное фото для первого слайда.
          </li>
          <li style={styles.li}>
            <strong>AI-генерация lifestyle-сцен</strong> из этого исходника через{" "}
            <Link href="/app" style={{ color: "#7c3aed" }}>Aiviso</Link> — 2 минуты на карточку,
            от 15 ₽ за кадр. 100 товаров × 5 кадров = 500 фото за один рабочий день.
          </li>
          <li style={styles.li}>
            <strong>Экспорт в нужных форматах</strong> — 900×1200 для WB и Ozon одновременно,
            без ручного кадрирования.
          </li>
        </ol>
        <p style={styles.p}>
          Один клиент из категории «Товары для дома» подготовил таким способом 160 карточек
          с полным комплектом фото за 3 дня вместо 3 недель при студийном подходе.
          Общий бюджет на фото — 24 000 ₽ против расчётных 240 000 ₽.
        </p>

        <h2 style={styles.h2}>SEO при массовой загрузке: главные принципы</h2>
        <p style={styles.p}>
          Массовая загрузка создаёт соблазн использовать одинаковые заголовки и описания для
          похожих товаров. Это прямой путь к пессимизации — алгоритмы WB и Ozon выявляют
          дублирующийся контент.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>
            <strong>Уникальный заголовок</strong> для каждой карточки. Даже если отличие одно —
            цвет или размер. Формула: Тип + Бренд + Ключевое слово + Уникальная характеристика.
          </li>
          <li style={styles.li}>
            <strong>Уникальное описание</strong>. Создайте 3–5 шаблонных структур для своих
            категорий и меняйте конкретные цифры, материалы, применение.
          </li>
          <li style={styles.li}>
            <strong>Не копируйте описание у конкурентов</strong>. Площадки имеют антиплагиат —
            практика спорная, но риск есть.
          </li>
          <li style={styles.li}>
            <strong>Характеристики по справочнику + максимальное заполнение</strong>. Алгоритм
            Wildberries даёт буст карточкам с полностью заполненными атрибутами — это{" "}
            <Link href="/blog/harakteristiki-tovara-wb-ozon" style={{ color: "#7c3aed" }}>
              подтверждено практикой
            </Link>.
          </li>
        </ul>

        <h2 style={styles.h2}>Обновление существующих карточек через шаблон</h2>
        <p style={styles.p}>
          Шаблон нужен не только при создании — его используют и для массовых обновлений. Если нужно
          поменять цену на 200 позиций или добавить новый атрибут по всему каталогу — это делается
          через тот же механизм загрузки с уже существующими артикулами.
        </p>
        <p style={styles.p}>
          Важно: при обновлении через шаблон убедитесь, что фото не перезатрутся пустыми строками.
          На WB загрузка нового шаблона может сбросить привязанные фото, если поле фото в файле
          заполнено — даже пустой строкой. Перед массовым обновлением сделайте выгрузку текущего
          состояния карточек.
        </p>

        <h2 style={styles.h2}>Чек-лист перед массовой загрузкой карточек</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Скачан актуальный шаблон нужной категории (не старше 1 месяца)</li>
          <li style={styles.li}>Артикулы уникальны, не дублируют существующие в базе</li>
          <li style={styles.li}>Артикулы используют только допустимые символы (латиница + цифры + дефис)</li>
          <li style={styles.li}>Значения атрибутов взяты из справочника, а не введены произвольно</li>
          <li style={styles.li}>Заполнены все обязательные поля категории</li>
          <li style={styles.li}>Описания уникальны — не дублируют друг друга и конкурентов</li>
          <li style={styles.li}>Заголовки по формуле, содержат ключевые слова</li>
          <li style={styles.li}>Описания длиннее 500 символов (лучше — 1 000+)</li>
          <li style={styles.li}>Фото подготовлены заранее (900×1200, белый фон или lifestyle)</li>
          <li style={styles.li}>На Ozon: ссылки на фото прямые и открыты без авторизации</li>
          <li style={styles.li}>Файл сохранён в формате .xlsx (не .xls и не .csv)</li>
          <li style={styles.li}>Размер файла не превышает лимит (обычно 10–20 МБ)</li>
          <li style={styles.li}>Загрузка тестируется на 5–10 позициях перед полным файлом</li>
          <li style={styles.li}>Есть резервная копия шаблона с данными</li>
          <li style={styles.li}>После загрузки: проверен отчёт об ошибках</li>
          <li style={styles.li}>Карточки с ошибками исправлены и перезагружены отдельным файлом</li>
          <li style={styles.li}>Фото привязаны к карточкам (для WB — через интерфейс или API)</li>
          <li style={styles.li}>Первые карточки проверены в интерфейсе покупателя до старта рекламы</li>
        </ul>

        <h2 style={styles.h2}>Как распределить работу по времени</h2>
        <p style={styles.p}>
          Реалистичный тайминг для загрузки 100 новых карточек с нуля:
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Этап</th>
              <th style={styles.th}>Задача</th>
              <th style={styles.th}>Время</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>День 1</td>
              <td style={styles.td}>Съёмка исходников, подготовка базы данных товаров</td>
              <td style={styles.td}>6–8 ч</td>
            </tr>
            <tr>
              <td style={styles.td}>День 2</td>
              <td style={styles.tdAccent}><strong>AI-генерация фото через Aiviso</strong></td>
              <td style={styles.tdAccent}><strong>3–4 ч на 100 товаров</strong></td>
            </tr>
            <tr>
              <td style={styles.td}>День 3</td>
              <td style={styles.td}>Заполнение Excel-шаблона</td>
              <td style={styles.td}>4–6 ч</td>
            </tr>
            <tr>
              <td style={styles.td}>День 3 (вечер)</td>
              <td style={styles.td}>Загрузка тестовой партии (10 позиций), исправление ошибок</td>
              <td style={styles.td}>1–2 ч</td>
            </tr>
            <tr>
              <td style={styles.td}>День 4</td>
              <td style={styles.td}>Загрузка полного файла, привязка фото, финальная проверка</td>
              <td style={styles.td}>3–4 ч</td>
            </tr>
          </tbody>
        </table>
        <p style={styles.p}>
          Итого: 4 рабочих дня на 100 позиций. Студийный путь при такому объёме — 3–4 недели.
        </p>

        <div
          style={{
            marginTop: 48,
            padding: "20px 24px",
            background: "#f5f3ff",
            border: "1px solid #ddd6fe",
            borderRadius: 16,
          }}
        >
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Готовишь каталог к массовой загрузке?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>
              Загрузи первый товар в Aiviso
            </Link>{" "}
            — 13 кредитов бесплатно на старте. Получи готовые фото 900×1200 для WB и Ozon за 2 минуты
            и пойми, насколько быстро можно закрыть весь каталог.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>
          Читайте также:
        </h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li style={{ marginBottom: 8 }}>
            <Link href="/blog/razmery-foto-marketpleysov" style={{ color: "#7c3aed" }}>
              Размеры фото для маркетплейсов: WB, Ozon, Яндекс.Маркет
            </Link>
          </li>
          <li style={{ marginBottom: 8 }}>
            <Link href="/blog/harakteristiki-tovara-wb-ozon" style={{ color: "#7c3aed" }}>
              Характеристики товара на WB и Ozon: как заполнять чтобы продавать
            </Link>
          </li>
          <li style={{ marginBottom: 8 }}>
            <Link href="/blog/klyuchevye-slova-kartochki-wildberries" style={{ color: "#7c3aed" }}>
              Ключевые слова для карточки на Wildberries: пошаговый гайд
            </Link>
          </li>
          <li style={{ marginBottom: 8 }}>
            <Link href="/blog" style={{ color: "#7c3aed" }}>
              Все статьи блога Aiviso
            </Link>
          </li>
        </ul>
      </article>
    </>
  );
}
