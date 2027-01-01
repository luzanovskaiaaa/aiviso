import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Фото товаров для животных на WB и Ozon — Aiviso",
  description: "Как снимать лежанки, игрушки, миски и корма для карточек Wildberries и Ozon: свет, масштаб, питомцы в кадре, частые ошибки и чек-лист из 15 пунктов.",
  alternates: { canonical: "/blog/kak-fotografirovat-tovary-dlya-zhivotnyh" },
  openGraph: {
    title: "Как фотографировать товары для животных для маркетплейсов",
    description: "Лежанки, игрушки, миски, корма: свет, масштаб, питомец в кадре и чек-лист перед загрузкой.",
    url: "/blog/kak-fotografirovat-tovary-dlya-zhivotnyh",
    type: "article",
    locale: "ru_RU",
  },
  keywords: [
    "фото товаров для животных",
    "зоотовары wildberries",
    "зоотовары ozon",
    "как фотографировать лежанку",
    "фото игрушек для собак",
    "карточка зоотоваров",
    "главное фото зоотовара",
    "съёмка товаров для питомцев",
  ],
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Как фотографировать товары для животных для Wildberries и Ozon",
  description: "Съёмка лежанок, игрушек, мисок и кормов для карточек маркетплейсов: свет, масштаб, питомцы в кадре, ошибки и чек-лист.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/kak-fotografirovat-tovary-dlya-zhivotnyh",
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    { "@type": "ListItem", position: 3, name: "Фото товаров для животных", item: "https://aiviso.ru/blog/kak-fotografirovat-tovary-dlya-zhivotnyh" },
  ],
};

const styles = {
  h2: { fontSize: 24, fontWeight: 700, margin: "40px 0 12px", lineHeight: 1.3 } as React.CSSProperties,
  h3: { fontSize: 19, fontWeight: 600, margin: "24px 0 10px" } as React.CSSProperties,
  p: { margin: "10px 0" } as React.CSSProperties,
  ul: { paddingLeft: 24, margin: "8px 0" } as React.CSSProperties,
  li: { margin: "6px 0" } as React.CSSProperties,
  table: { width: "100%", borderCollapse: "collapse" as const, fontSize: 14, margin: "16px 0" },
  th: { padding: "10px 12px", border: "1px solid #e5e7eb", textAlign: "left" as const, background: "#f9fafb" },
  td: { padding: "10px 12px", border: "1px solid #e5e7eb" },
  tdAccent: { padding: "10px 12px", border: "1px solid #ddd6fe", background: "#f5f3ff" },
};

export default function KakFotografirovatTovaryDlyaZhivotnyh() {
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
          <span style={{ color: "#1f2937" }}>Фото товаров для животных</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Как фотографировать товары для животных: лежанки, игрушки, миски, корма
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 1 января 2027 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Зоотовары покупают глазами владельца, а пользуется ими питомец. Карточка должна показать
          размер, материал и безопасность, и при этом не превратиться в фотосессию с мечущимся котом.
          Ниже разбираем, как снимать каждую подкатегорию и где селлеры теряют конверсию.
        </p>

        <h2 style={styles.h2}>Чем зоотовары отличаются от остального каталога</h2>
        <p style={styles.p}>
          У покупателя зоотоваров три главных страха: товар окажется не того размера, питомец его
          не примет, материал небезопасен. Фото должно закрывать все три. Поэтому одной красивой
          картинки на белом фоне мало, а выдуманная сцена с «идеальным» щенком только повышает
          возвраты.
        </p>
        <p style={styles.p}>
          Ещё одна особенность: в категории много размерных рядов (лежанка S, M, L, игрушка для
          мелких и крупных пород). Если размер не считывается с первого взгляда, покупатель берёт
          «на глаз», ошибается и оформляет возврат.
        </p>

        <h2 style={styles.h2}>Оборудование и свет</h2>
        <p style={styles.p}>
          Хватит смартфона, штатива и двух источников света. Дорогая техника не нужна, нужна
          стабильность кадра от товара к товару.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Два LED-софтбокса или окно плюс белый отражатель. Свет мягкий, без жёстких теней.</li>
          <li style={styles.li}>Штатив и одна и та же высота камеры для всей серии. Так линейка размеров выглядит единообразно.</li>
          <li style={styles.li}>Белый ватман или бесшовный фон для предметки, плед или ковёр для лайфстайла.</li>
          <li style={styles.li}>Линейка или рулетка в кадре для размерного слайда.</li>
        </ul>

        <h2 style={styles.h2}>Съёмка по подкатегориям</h2>

        <h3 style={styles.h3}>Лежанки, домики, когтеточки</h3>
        <p style={styles.p}>
          Крупный мягкий товар. Главные проблемы: мятая ткань, потерянная форма, непонятный размер.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Перед съёмкой отпарьте ткань и взбейте наполнитель, борта должны держать форму.</li>
          <li style={styles.li}>Главное фото снимайте под углом 30–40° сверху, чтобы были видны и борт, и посадочная часть.</li>
          <li style={styles.li}>Покажите размер рядом с предметом, который знают все: обувь, обычная подушка, рулетка. Подпись «60×45 см» на слайде обязательна.</li>
          <li style={styles.li}>Отдельный кадр крупным планом на шов и ткань: покупатели проверяют качество строчки.</li>
        </ul>

        <h3 style={styles.h3}>Игрушки и лакомства-игрушки</h3>
        <p style={styles.p}>
          Небольшой товар с яркими цветами. Здесь выигрывает масштаб и демонстрация прочности.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Главное фото: игрушка крупно, на светлом фоне, без лишних предметов. Мелкие товары в кадре должны занимать не меньше 70% площади.</li>
          <li style={styles.li}>Слайд с ладонью человека показывает реальный размер лучше любой цифры.</li>
          <li style={styles.li}>Слайд «для каких пород»: иконки размеров или фото с питомцем подходящего размера.</li>
          <li style={styles.li}>Если игрушка пищит, жуётся или светится, это нужно показать отдельным кадром со стрелкой и подписью.</li>
        </ul>

        <h3 style={styles.h3}>Миски, поилки, переноски</h3>
        <p style={styles.p}>
          Блестящий металл и глянцевый пластик ловят блики. Ставьте свет сбоку и чуть сверху, а
          для металла используйте белую ткань-рассеиватель. Показывайте объём: миску наполните
          водой или кормом до нормального уровня, это сразу считывается как «на сколько порций».
          У переносок покажите, как открываются дверцы и застёжки, и внутреннее пространство.
        </p>

        <h3 style={styles.h3}>Корма и лакомства</h3>
        <p style={styles.p}>
          Упаковка с мелким шрифтом состава. Главное фото снимайте строго прямо, без перспективных
          искажений, иначе текст на пачке читается плохо. Второй кадр: содержимое пачки в миске
          крупно. Третий: таблица суточных норм или совместимость по возрасту и породе. Для
          кормов действует правило маркировки и состава: на фото должен быть читаем обязательный
          текст с упаковки.
        </p>

        <h2 style={styles.h2}>Питомец в кадре: когда нужен и как снять</h2>
        <p style={styles.p}>
          Кадр с питомцем повышает доверие, но только реальный. Если собака обнюхивает лежанку и
          ложится на неё, покупатель видит, что товар работает. Если на картинке гладкий
          «идеальный» пёс, а в реальности не вписывается ни один реальный питомец, вы получите
          возвраты и отзывы про «не как на фото».
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Снимайте серией по 60–100 кадров: из них используется 2–3.</li>
          <li style={styles.li}>Угощение в руке помощника, а не в кадре, держит внимание питомца.</li>
          <li style={styles.li}>Питомец соответствует размеру товара: не ставьте мейн-куна в лежанку для йорка.</li>
          <li style={styles.li}>Не снимайте с питомцем главное фото. Главное всегда предметка, а питомца оставьте на 2–5 слайды.</li>
        </ul>

        <h2 style={styles.h2}>Ошибки, которые дороже всего стоят</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Ошибка</th>
              <th style={styles.th}>К чему ведёт</th>
              <th style={styles.th}>Как исправить</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Нет размера на слайде</td>
              <td style={styles.tdAccent}>Возвраты «не подошёл» до 15–20%</td>
              <td style={styles.td}>Размерный слайд с ладонью или рулеткой</td>
            </tr>
            <tr>
              <td style={styles.td}>Цвет на фото ярче, чем в жизни</td>
              <td style={styles.tdAccent}>Отзывы «не тот цвет»</td>
              <td style={styles.td}>Серая карта и одинаковые настройки камеры</td>
            </tr>
            <tr>
              <td style={styles.td}>Мятая ткань лежанки</td>
              <td style={styles.tdAccent}>Ощущение дешёвого товара</td>
              <td style={styles.td}>Отпаривание перед съёмкой</td>
            </tr>
            <tr>
              <td style={styles.td}>Блики на металлической миске</td>
              <td style={styles.tdAccent}>Не видна форма и качество</td>
              <td style={styles.td}>Боковой свет и рассеиватель</td>
            </tr>
            <tr>
              <td style={styles.td}>Питомец не по размеру товара</td>
              <td style={styles.tdAccent}>Неверный выбор размера</td>
              <td style={styles.td}>Модель подходящей породы</td>
            </tr>
          </tbody>
        </table>

        <h2 style={styles.h2}>Пример из практики</h2>
        <p style={styles.p}>
          Типичная история селлера лежанок для кошек: 4 размера, на всех слайдах одинаковые
          кадры без габаритов, возвраты «мала» около 14%. После добавления слайда с размерной
          сеткой, рулеткой в кадре и фото кошки на самой лежанке возвраты по этой причине обычно
          падают в два раза, а доля добавлений в корзину растёт на 10–15%. Измеряйте до и после
          на одной и той же карточке, иначе эффект потеряется в сезонных колебаниях.
        </p>

        <h2 style={styles.h2}>Как ускорить съёмку каталога с помощью AI</h2>
        <p style={styles.p}>
          Если в каталоге 40–80 позиций в нескольких размерах и цветах, студийная съёмка каждой
          съедает недели. Рабочая схема: одна чистая предметка на белом фоне, а остальное
          (интерьерная сцена, размерный слайд, фон под сезон) делается генерацией.{" "}
          <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>В Aiviso</Link>{" "}
          исходное фото товара сохраняет форму, швы и цвет, а фон и сцена меняются. Питомца
          лучше снимать живым, AI используйте для фонов и вспомогательных кадров. Подробнее о
          разнице подходов: <Link href="/blog/ai-vs-fotograf" style={{ color: "#7c3aed", textDecoration: "underline" }}>AI против фотографа</Link>.
        </p>

        <h2 style={styles.h2}>Порядок слайдов в карточке зоотовара</h2>
        <p style={styles.p}>
          Покупатель листает быстро, поэтому каждый слайд отвечает на один вопрос. Рабочая
          последовательность из восьми кадров:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>1. Главное фото.</strong> Предметка на светлом фоне. Задача: выделиться в ленте и быть узнаваемой в миниатюре 200 пикселей.</li>
          <li style={styles.li}><strong>2. Размер.</strong> Габариты с цифрами и ориентир: ладонь, рулетка, обувь.</li>
          <li style={styles.li}><strong>3. Питомец с товаром.</strong> Реальный кадр использования.</li>
          <li style={styles.li}><strong>4. Материал и швы.</strong> Крупный план ткани, наполнителя, фурнитуры.</li>
          <li style={styles.li}><strong>5. Функции.</strong> Съёмный чехол, нескользящее дно, пищалка, антислип.</li>
          <li style={styles.li}><strong>6. Размерная сетка.</strong> Для какой породы и веса подходит каждый размер.</li>
          <li style={styles.li}><strong>7. Уход.</strong> Машинная стирка, температура, чистка.</li>
          <li style={styles.li}><strong>8. Комплектация и цвета.</strong> Что приходит в коробке и какие варианты есть.</li>
        </ul>
        <p style={styles.p}>
          Если у товара несколько цветов, не делайте отдельную карточку на каждый без причины:
          склейка через вариации собирает отзывы в одном месте и поднимает рейтинг всей группы.
          Подробнее о механике в статье про{" "}
          <Link href="/blog/variativnost-kartochki-wb-ozon" style={{ color: "#7c3aed", textDecoration: "underline" }}>вариативность карточки</Link>.
        </p>

        <h2 style={styles.h2}>Сезонность категории и когда обновлять фото</h2>
        <p style={styles.p}>
          Зоотовары продаются круглый год, но пики разные. Лежанки, тёплая одежда и домики
          растут с октября по февраль. Шлейки, поилки для улицы, охлаждающие коврики и
          переноски вырастают с апреля. Перед пиком у вас должно быть 3–4 недели на обновление
          карточек: алгоритмам маркетплейсов нужно время, чтобы собрать статистику по новым
          фото. Меняйте сначала главное фото у самых ходовых позиций, замеряйте CTR неделю и
          только потом обновляйте остальные слайды. Так вы не потеряете позиции, если новое
          фото сработало хуже старого.
        </p>

        <h2 style={styles.h2}>Что проверять в аналитике после обновления</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>CTR из поиска в карточку. Если растёт, главное фото сработало.</li>
          <li style={styles.li}>Конверсия из просмотра в корзину. Растёт, когда размерный слайд и сцены закрывают вопросы.</li>
          <li style={styles.li}>Доля возвратов по причине «не подошёл размер» и «не соответствует фото».</li>
          <li style={styles.li}>Вопросы покупателей в карточке. Если повторяется один и тот же вопрос, добавьте ответ на слайд.</li>
        </ul>

        <h2 style={styles.h2}>Чек-лист перед загрузкой карточки</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Главное фото: предметка на светлом фоне, товар занимает 70–85% кадра.</li>
          <li style={styles.li}>Формат 3:4, размер 900×1200 для Wildberries и Ozon.</li>
          <li style={styles.li}>Нет бликов на металле и глянце.</li>
          <li style={styles.li}>Ткань отпарена, форма держится.</li>
          <li style={styles.li}>Есть слайд с размерами и ориентиром (ладонь, рулетка).</li>
          <li style={styles.li}>Есть слайд «для каких питомцев» с весом или породой.</li>
          <li style={styles.li}>Крупный план материала и швов.</li>
          <li style={styles.li}>Цвет совпадает с реальным, проверено на трёх экранах.</li>
          <li style={styles.li}>Состав и маркировка на упаковке корма читаются.</li>
          <li style={styles.li}>Питомец в кадре реальный и соответствует размеру товара.</li>
          <li style={styles.li}>Показана функция: пищалка, крепление, разбор, мытьё.</li>
          <li style={styles.li}>Комплектация на отдельном кадре.</li>
          <li style={styles.li}>Инфографика без перегруза: не больше 3 тезисов.</li>
          <li style={styles.li}>Все варианты размеров сняты с одной высоты и в одном свете.</li>
          <li style={styles.li}>Вес файла до 10 МБ, формат JPEG.</li>
        </ul>

        <h2 style={styles.h2}>Вывод</h2>
        <p style={styles.p}>
          В зоотоварах побеждает карточка, которая снимает страхи покупателя: размер, безопасность,
          реальное использование питомцем. Снимите чистую предметку, добавьте размерный слайд,
          одну-две живые сцены с питомцем, и у вас будет набор, который работает на конверсию.
          Другие гайды по съёмке собраны <Link href="/blog" style={{ color: "#7c3aed", textDecoration: "underline" }}>в блоге</Link>, а
          про размеры и форматы загрузки читайте в{" "}
          <Link href="/blog/razmery-foto-marketpleysov" style={{ color: "#7c3aed", textDecoration: "underline" }}>чек-листе по размерам фото</Link>.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Хотите обновить фото зоотоваров за вечер?</strong>{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>Откройте Aiviso</Link>
            {" "}и загрузите одно фото товара. Получите готовые кадры 3:4 для Wildberries и Ozon и сравните с вашей текущей карточкой.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li><Link href="/blog/foto-dlya-wildberries" style={{ color: "#7c3aed" }}>Как сделать фото для Wildberries в 2026</Link></li>
          <li><Link href="/blog/glavnoe-foto-kartochki" style={{ color: "#7c3aed" }}>Главное фото карточки</Link></li>
          <li><Link href="/blog/bliki-na-foto-tovara" style={{ color: "#7c3aed" }}>Блики на фото товара</Link></li>
          <li><Link href="/" style={{ color: "#7c3aed" }}>Aiviso: AI-фото для селлеров</Link></li>
        </ul>
      </article>
    </>
  );
}
