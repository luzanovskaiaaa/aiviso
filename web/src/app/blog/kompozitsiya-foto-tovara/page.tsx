import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Композиция фото товара: кадрирование для WB и Ozon — Aiviso",
  description:
    "Как кадрировать фото товара для Wildberries и Ozon: доля товара в кадре, поля, ракурс, safe-зона под бейджи. Чек-лист из 14 пунктов и кейс: CTR с 2,2% до 3,9%.",
  alternates: { canonical: "/blog/kompozitsiya-foto-tovara" },
  openGraph: {
    title: "Композиция фото товара: кадрирование для WB и Ozon — Aiviso",
    description:
      "Доля товара в кадре, поля, ракурс и safe-зона под бейджи маркетплейса. Чек-лист из 14 пунктов и кейс с ростом CTR.",
    url: "/blog/kompozitsiya-foto-tovara",
    type: "article",
    locale: "ru_RU",
  },
  keywords: [
    "композиция фото товара",
    "кадрирование фото для маркетплейса",
    "главное фото wildberries",
    "фото 900x1200",
    "как расположить товар в кадре",
    "фото для ozon",
    "ctr карточки",
    "съёмка товара для карточки",
  ],
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Композиция фото товара: как кадрировать для Wildberries и Ozon",
  description:
    "Доля товара в кадре, поля, ракурс и safe-зона под бейджи маркетплейса. Чек-лист из 14 пунктов и кейс с ростом CTR.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/kompozitsiya-foto-tovara",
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
      name: "Композиция фото товара",
      item: "https://aiviso.ru/blog/kompozitsiya-foto-tovara",
    },
  ],
};

const styles = {
  h2: { fontSize: 26, fontWeight: 800, letterSpacing: "-0.03em", margin: "44px 0 12px", lineHeight: 1.2 } as React.CSSProperties,
  h3: { fontSize: 19, fontWeight: 700, margin: "24px 0 10px" } as React.CSSProperties,
  p: { margin: "10px 0" } as React.CSSProperties,
  ul: { paddingLeft: 24, margin: "8px 0" } as React.CSSProperties,
  li: { margin: "6px 0" } as React.CSSProperties,
  table: { width: "100%", borderCollapse: "collapse" as const, fontSize: 14, margin: "16px 0" },
  th: { padding: "10px 12px", border: "1px solid #e5e7eb", textAlign: "left" as const, background: "#f9fafb" },
  td: { padding: "10px 12px", border: "1px solid #e5e7eb" },
  tdAccent: { padding: "10px 12px", border: "1px solid #ddd6fe", background: "#f5f3ff" },
  link: { color: "#7c3aed", textDecoration: "underline" } as React.CSSProperties,
};

export default function KompozitsiyaFotoTovara() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_JSONLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSONLD) }} />
      <article style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 80px", fontFamily: "system-ui, -apple-system, sans-serif", color: "#1f2937", lineHeight: 1.75, fontSize: 16 }}>
        <nav aria-label="Хлебные крошки" style={{ fontSize: 13, color: "#6b7280", marginBottom: 16 }}>
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Главная</Link>
          {" → "}
          <Link href="/blog" style={{ color: "inherit", textDecoration: "none" }}>Блог</Link>
          {" → "}
          <span style={{ color: "#1f2937" }}>Композиция фото товара</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Композиция фото товара: как кадрировать для Wildberries и Ozon
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 28 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Два одинаковых товара с одинаковым светом и фоном продаются по-разному, если в одном кадре
          изделие занимает 45% площади, а в другом 80%. Композиция решает, прочитает ли покупатель
          товар за долю секунды в листинге. Ниже: конкретные пропорции, поля и ракурсы для формата 3:4.
        </p>

        <h2 style={styles.h2}>Почему кадрирование влияет на CTR</h2>
        <p style={styles.p}>
          В поисковой выдаче карточка на смартфоне показывается примерно 170-190 пикселей по ширине.
          Фото 900 × 1200 уменьшается в 5 раз. Всё, что мельче 10% площади кадра, превращается в
          шум: тонкие ремешки, мелкие надписи, фактура ткани. Покупатель решает, открывать карточку
          или листать дальше, за 1-2 секунды, и в это время он читает только силуэт и цвет.
        </p>
        <p style={styles.p}>
          Поэтому композиция главного фото работает как миниатюра на YouTube: товар крупно, фон не
          спорит с ним, лишних предметов нет. Остальные слайды можно строить свободнее, но первый
          кадр подчиняется жёстким правилам.
        </p>

        <h2 style={styles.h2}>Формат кадра: 3:4 и ничего другого</h2>
        <p style={styles.p}>
          Wildberries и Ozon сегодня работают с вертикальным форматом 3:4: пресет выгрузки
          900 × 1200 пикселей. Снимайте сразу с запасом по разрешению, например 1800 × 2400, и
          кадрируйте под 3:4 до обработки. Если снять горизонтально и потом резать, вы потеряете до
          45% площади матрицы, а товар придётся либо обрезать, либо оставлять с огромными полями.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Телефон держите вертикально, включите сетку 3:4 в настройках камеры.</li>
          <li style={styles.li}>Длинные товары (удочки, лыжи, швабры) ставьте по диагонали, а не уменьшайте до полоски.</li>
          <li style={styles.li}>Широкие товары (пледы, ковры) снимайте с небольшим наклоном камеры сверху, чтобы они заполнили высоту кадра.</li>
        </ul>

        <h2 style={styles.h2}>Доля товара в кадре: цифры по типам</h2>
        <p style={styles.p}>
          Ориентир для главного фото: товар занимает 70-85% высоты или ширины кадра, в зависимости
          от того, какая сторона длиннее. Меньше 60% товар теряется в листинге, больше 90% он упирается
          в края, а на карточке WB поверх фото ложатся бейджи.
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Тип товара</th>
              <th style={styles.th}>Доля в кадре</th>
              <th style={styles.th}>Ракурс главного фото</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Одежда на манекене или модели</td>
              <td style={styles.tdAccent}>80-90% высоты</td>
              <td style={styles.td}>Фронт, полный рост или по пояс</td>
            </tr>
            <tr>
              <td style={styles.td}>Обувь</td>
              <td style={styles.tdAccent}>75-85% ширины</td>
              <td style={styles.td}>Три четверти, носок вправо</td>
            </tr>
            <tr>
              <td style={styles.td}>Косметика, флаконы</td>
              <td style={styles.tdAccent}>70-80% высоты</td>
              <td style={styles.td}>Фронт, этикетка читается</td>
            </tr>
            <tr>
              <td style={styles.td}>Мелочи (украшения, аксессуары)</td>
              <td style={styles.tdAccent}>60-75% ширины</td>
              <td style={styles.td}>Крупный план, один предмет</td>
            </tr>
            <tr>
              <td style={styles.td}>Крупные товары (мебель, техника)</td>
              <td style={styles.tdAccent}>75-85% ширины</td>
              <td style={styles.td}>Три четверти сверху-сбоку</td>
            </tr>
            <tr>
              <td style={styles.td}>Наборы и комплекты</td>
              <td style={styles.tdAccent}>70-80% совокупно</td>
              <td style={styles.td}>Все предметы в одном ряду или веером</td>
            </tr>
          </tbody>
        </table>

        <h2 style={styles.h2}>Поля и safe-зона под бейджи</h2>
        <p style={styles.p}>
          Площадки накладывают на фото служебные элементы: бейдж скидки, метку «Выбор покупателей»,
          рейтинг, иногда лого магазина. Они занимают верхний левый и нижний правый углы. Если
          важная деталь там, её закроет интерфейс.
        </p>
        <h3 style={styles.h3}>Как рассчитать поля</h3>
        <ul style={styles.ul}>
          <li style={styles.li}>Сверху и снизу оставьте по 6-8% высоты (72-96 пикселей на 1200).</li>
          <li style={styles.li}>По бокам по 5-7% ширины (45-63 пикселя на 900).</li>
          <li style={styles.li}>В верхний левый угол не ставьте логотип бренда и надписи, там чаще всего появляются метки.</li>
          <li style={styles.li}>Нижний правый угол оставьте пустым: туда ложится кнопка избранного или рейтинг.</li>
        </ul>
        <h3 style={styles.h3}>Центр или смещение</h3>
        <p style={styles.p}>
          Для главного фото ставьте товар по центру с небольшим смещением вверх: оптический центр
          кадра находится на 3-5% выше геометрического. Если товар стоит строго посередине, он
          визуально «проваливается» вниз. Тень или отражение, если они есть, учитывайте в нижнем поле.
        </p>

        <h2 style={styles.h2}>Ракурс: какой угол читается лучше</h2>
        <p style={styles.p}>
          Съёмка строго спереди даёт плоскую картинку, строго сверху хорошо работает только для
          плоских предметов. Для большинства товаров лучше всего читается ракурс «три четверти»:
          камера повёрнута на 30-45° от фронтальной оси и приподнята на 15-20° над горизонтом.
          Так видны сразу две грани, форма и объём.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Высокие предметы</strong> (бутылки, вазы) снимайте на уровне середины предмета, иначе верх искажается.</li>
          <li style={styles.li}><strong>Низкие предметы</strong> (кружки, шкатулки) снимайте сверху под углом 30-40°, чтобы показать внутренность.</li>
          <li style={styles.li}><strong>Одежду</strong> снимайте с уровня груди, а не снизу вверх: снизу ноги визуально укорачиваются.</li>
          <li style={styles.li}><strong>Фокусное расстояние</strong> от 50 мм в эквиваленте полного кадра. Широкий угол телефона (0,5x) искажает пропорции и для карточки не подходит.</li>
        </ul>

        <h2 style={styles.h2}>Композиция на остальных слайдах</h2>
        <p style={styles.p}>
          Второй и последующие слайды нужны, чтобы закрыть вопросы, которые остались после главного
          фото. Композиция здесь подчинена задаче кадра.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Слайд 2.</strong> Другой ракурс или товар в использовании. Доля товара 50-70%, остальное контекст.</li>
          <li style={styles.li}><strong>Слайд 3.</strong> Крупный план материала или детали. Деталь занимает 80-100% кадра, это единственный слайд, где можно обрезать товар.</li>
          <li style={styles.li}><strong>Слайд 4.</strong> Масштаб: рука, человек или знакомый предмет рядом. Подробнее в статье про <Link href="/blog/masshtab-tovara-na-foto" style={styles.link}>масштаб товара на фото</Link>.</li>
          <li style={styles.li}><strong>Инфографика.</strong> Товар уменьшается до 40-55% кадра, остальное место под текст и стрелки.</li>
        </ul>
        <p style={styles.p}>
          Единая композиция по всем слайдам выглядит дисциплинированно: одинаковые поля, одинаковая
          линия горизонта, одинаковая высота товара. Покупатель, листая галерею, не чувствует
          «скачков» масштаба.
        </p>

        <h2 style={styles.h2}>Кейс: CTR с 2,2% до 3,9% после перекадрирования</h2>
        <p style={styles.p}>
          Селлер сумок и рюкзаков (около 40 артикулов) снимал главные фото на телефон. Товар
          занимал примерно 48% кадра, вокруг оставалось много белого поля, плюс в верхнем левом
          углу стоял логотип магазина. На WB эти карточки показывали CTR в районе 2,2%.
        </p>
        <p style={styles.p}>
          За два вечера он перекадрировал исходные фото: товар увеличился до 78-82% высоты кадра,
          сдвинулся на 4% вверх, логотип убрали, ракурс сменили на три четверти. Новая съёмка не
          понадобилась. Через две недели CTR вырос до 3,9%, а число заказов по 12 самым
          просматриваемым артикулам увеличилось на 31%. Цены и реклама за это время не менялись.
        </p>
        <p style={styles.p}>
          Вывод простой: перед тем как тратить деньги на новую съёмку, проверьте, не теряет ли ваш
          текущий кадр половину площади на пустое поле.
        </p>

        <h2 style={styles.h2}>Чек-лист композиции: 14 пунктов</h2>
        <p style={styles.p}>Пройдите по списку для каждого главного фото:</p>
        <ul style={styles.ul}>
          <li style={styles.li}>Кадр в формате 3:4, итоговый размер 900 × 1200 или больше.</li>
          <li style={styles.li}>Товар занимает 70-85% высоты или ширины кадра.</li>
          <li style={styles.li}>Поля сверху и снизу не меньше 6% высоты.</li>
          <li style={styles.li}>Поля по бокам не меньше 5% ширины.</li>
          <li style={styles.li}>Верхний левый угол пуст, там нет логотипа и надписей.</li>
          <li style={styles.li}>Нижний правый угол свободен от важных деталей.</li>
          <li style={styles.li}>Товар смещён на 3-5% выше геометрического центра.</li>
          <li style={styles.li}>Ракурс три четверти или фронт, без перекоса от широкого угла.</li>
          <li style={styles.li}>Горизонт ровный, вертикали не заваливаются.</li>
          <li style={styles.li}>В кадре один главный предмет, без лишнего реквизита.</li>
          <li style={styles.li}>Тень или отражение не уходят за край кадра.</li>
          <li style={styles.li}>Фото уменьшено до 180 пикселей по ширине и товар по-прежнему узнаваем.</li>
          <li style={styles.li}>Все слайды одной карточки выдержаны в одинаковых полях и масштабе.</li>
          <li style={styles.li}>Рядом с карточками топ-3 конкурентов ваш кадр не выглядит мельче.</li>
        </ul>

        <h2 style={styles.h2}>Как проверить композицию за 5 минут</h2>
        <p style={styles.p}>
          Откройте выдачу WB или Ozon на телефоне по вашему главному запросу и сделайте скриншот
          первых 12 карточек. Вставьте свою карточку в этот скриншот рядом с конкурентами. Если
          ваш товар визуально меньше соседей или сливается с фоном, кадрируйте крупнее. Этот тест
          бесплатный и показывает ровно то, что видит покупатель.
        </p>
        <p style={styles.p}>
          Когда каталог большой, перекадрировать вручную сотню артикулов долго. В{" "}
          <Link href="/app" style={styles.link}>кабинете Aiviso</Link>{" "}
          итоговые кадры сразу выходят в 3:4 с нужными полями, а размеры под выгрузку на WB и Ozon
          (900 × 1200) готовятся автоматически. Если сначала хотите посмотреть, как это выглядит,
          загляните на{" "}
          <Link href="/" style={styles.link}>главную страницу</Link>{" "}
          с примерами до и после.
        </p>

        <h2 style={styles.h2}>Частые ошибки</h2>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Товар обрезан по краю.</strong> Даже если обрезан только шнурок или ручка, выглядит как брак съёмки.</li>
          <li style={styles.li}><strong>Слишком много воздуха.</strong> Товар в центре на четверти площади, остальное пустота. Самая частая ошибка у новичков.</li>
          <li style={styles.li}><strong>Широкий угол телефона.</strong> Края товара растягиваются, пропорции врут, покупатель получает другую форму.</li>
          <li style={styles.li}><strong>Разный масштаб слайдов.</strong> Первое фото крупно, второе мелко, третье снова крупно. Галерея выглядит случайной.</li>
          <li style={styles.li}><strong>Логотип магазина на фото.</strong> Он конфликтует с бейджами и в ряде категорий считается нарушением правил площадки.</li>
        </ul>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Хочешь проверить композицию своих карточек?</strong>{" "}
            Загрузи фото товара в{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Aiviso</Link>
            {" "}и получи готовые кадры 3:4 с правильными полями под Wildberries и Ozon. Новым аккаунтам доступны стартовые кредиты бесплатно.
          </p>
          <p style={{ margin: "14px 0 0" }}>
            <Link
              href="/app"
              style={{ display: "inline-block", padding: "10px 20px", background: "#7c3aed", color: "white", borderRadius: 12, fontWeight: 700, fontSize: 15, textDecoration: "none" }}
            >
              Попробовать в Aiviso →
            </Link>
          </p>
        </div>

        <div style={{ margin: "48px 0 0", borderTop: "1px solid #e5e7eb", paddingTop: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
          <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
            <li><Link href="/blog/glavnoe-foto-kartochki" style={{ color: "#7c3aed" }}>Главное фото карточки: 8 правил первого слайда</Link></li>
            <li><Link href="/blog/razmery-foto-marketpleysov" style={{ color: "#7c3aed" }}>Размеры фото для маркетплейсов</Link></li>
            <li><Link href="/blog/masshtab-tovara-na-foto" style={{ color: "#7c3aed" }}>Масштаб товара на фото</Link></li>
            <li><Link href="/blog" style={{ color: "#7c3aed" }}>Все статьи блога</Link></li>
          </ul>
        </div>
      </article>
    </>
  );
}
