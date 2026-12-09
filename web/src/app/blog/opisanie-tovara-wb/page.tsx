import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Как написать описание товара для Wildberries — Aiviso",
  description: "Формула, структура и чек-лист из 12 пунктов для продающего описания на WB. Ключевые слова, длина, типичные ошибки. Кейс: конверсия с 3,2% до 5,7% без изменений фото.",
  keywords: [
    "описание товара wildberries",
    "как написать описание для wildberries",
    "текст для карточки wb",
    "ключевые слова wildberries",
    "seo описание wildberries",
    "продающее описание маркетплейс",
    "карточка товара wildberries",
    "оптимизация карточки wb",
  ],
  alternates: { canonical: "/blog/opisanie-tovara-wb" },
  openGraph: {
    title: "Как написать описание товара для Wildberries — Aiviso",
    description: "Формула и чек-лист из 12 пунктов для продающего описания на WB. Кейс: конверсия с 3,2% до 5,7%.",
    url: "/blog/opisanie-tovara-wb",
    type: "article",
    locale: "ru_RU",
  },
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Как написать описание товара для Wildberries: полное руководство 2026",
  description: "Формула, структура и чек-лист из 12 пунктов для продающего описания карточки на WB. Ключевые слова, длина, типичные ошибки.",
  image: "https://aiviso.ru/og.png",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: "https://aiviso.ru/blog/opisanie-tovara-wb",
  inLanguage: "ru-RU",
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://aiviso.ru/" },
    { "@type": "ListItem", position: 2, name: "Блог", item: "https://aiviso.ru/blog" },
    { "@type": "ListItem", position: 3, name: "Описание товара для Wildberries", item: "https://aiviso.ru/blog/opisanie-tovara-wb" },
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

export default function OpisanieTovaraWb() {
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
          <span style={{ color: "#1f2937" }}>Описание товара для Wildberries</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Как написать описание товара для Wildberries: формула и чек-лист
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 9 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Описание на Wildberries читают меньше 10% покупателей — но оно напрямую влияет на позиции в поиске через ключевые слова. Если текст написан правильно, карточка поднимается в органике без рекламы. Если написан по шаблону из интернета — алгоритм WB его игнорирует.
        </p>

        <h2 style={styles.h2}>Как WB использует описание для ранжирования</h2>
        <p style={styles.p}>
          Алгоритм Wildberries индексирует не только заголовок и характеристики, но и поле «Описание». Это значит, что ключевые слова, которые вы не поместили в заголовок из-за ограничения в 100 символов, можно добавить в описание — и карточка всё равно будет найдена по ним.
        </p>
        <p style={styles.p}>
          Один из наших клиентов в категории «Органайзеры для кухни» поднял карточку с 91-го на 23-е место за 4 недели после того, как переписал описание под 15 дополнительных запросов. Рекламный бюджет не менялся.
        </p>
        <p style={styles.p}>
          Механика простая: WB смотрит, по каким словам покупатели находят ваш товар и добавляют его в корзину. Если в описании есть точный запрос — карточка получает релевантность и показывается выше.
        </p>

        <h2 style={styles.h2}>Структура описания: что писать и в каком порядке</h2>
        <p style={styles.p}>
          Описание на WB — не художественный текст и не реклама. Это информационный блок с конкретными данными о товаре, написанный языком покупателя.
        </p>

        <h3 style={styles.h3}>Блок 1. Первые 2–3 предложения — ключевые факты</h3>
        <p style={styles.p}>
          Первый абзац должен отвечать на вопрос: «Что это за товар и кому он подойдёт?» Без лирики, сразу по делу.
        </p>
        <p style={styles.p}>
          Плохо: «Этот прекрасный органайзер станет отличным дополнением вашей кухни и подарит вам уют и порядок.»
        </p>
        <p style={styles.p}>
          Хорошо: «Пластиковый органайзер для кухонных принадлежностей. Три отсека: 15×10 см, 10×10 см, 10×5 см. Подходит для ящика шириной от 40 см. Материал: ABS-пластик, устойчивый к жиру и влаге.»
        </p>

        <h3 style={styles.h3}>Блок 2. Характеристики и применение</h3>
        <p style={styles.p}>
          Перечислите конкретные сценарии использования — не абстрактно, а через ситуации покупателя. Это добавляет дополнительные ключевые слова и снижает возвраты: покупатель понимает, для чего именно товар.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Укажите размеры, вес, материал, цвет — то, что нет в характеристиках</li>
          <li style={styles.li}>Напишите, для кого подходит (дети от 3 лет, взрослые, профессионалы)</li>
          <li style={styles.li}>Добавьте совместимость с другими вещами (подходит для раковин шириной 60–80 см)</li>
        </ul>

        <h3 style={styles.h3}>Блок 3. Снятие страхов</h3>
        <p style={styles.p}>
          Покупатели на WB боятся трёх вещей: «товар не тот, что на фото», «быстро сломается», «не подойдёт по размеру». Закройте каждое возражение одним конкретным фактом.
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>«Цвет соответствует фото: проверен нашим отделом контроля качества»</li>
          <li style={styles.li}>«Гарантия замены в течение 12 месяцев»</li>
          <li style={styles.li}>«В комплекте таблица размеров — выберете правильный»</li>
        </ul>

        <h2 style={styles.h2}>Как подобрать ключевые слова для описания</h2>
        <p style={styles.p}>
          Главная ошибка — писать ключи «как у конкурентов». Правильнее думать запросами своего покупателя.
        </p>
        <p style={styles.p}>
          Способ 1 — строка поиска WB. Начните вводить название товара и смотрите на подсказки. «Органайзер для» подсказывает: кухни, холодильника, косметики, ящика, специй, приборов. Каждая подсказка — потенциальный запрос для описания.
        </p>
        <p style={styles.p}>
          Способ 2 — раздел «Похожие запросы» в WB Аналитике. В кабинете продавца: Аналитика → Поисковые запросы → введите базовое слово. Вы увидите реальную частотность и можете отсортировать по количеству поисков.
        </p>
        <p style={styles.p}>
          Способ 3 — читайте вопросы покупателей на карточках конкурентов. Если люди спрашивают «подходит ли для детей до 3 лет?» — это ключевой запрос, которого нет в описании конкурента. Добавьте его к себе.
        </p>

        <h3 style={styles.h3}>Сколько ключей и как их вставлять</h3>
        <p style={styles.p}>
          Оптимальное описание для WB — 800–1500 символов. Не пытайтесь набить максимальный лимит в 5000 символов: длинные описания никто не читает, а «водяной» текст не помогает ранжированию.
        </p>
        <p style={styles.p}>
          Ключевые слова вставляйте естественно — 1–2 вхождения каждого запроса достаточно. Нагромождение ключей («органайзер органайзер органайзер кухня кухонный органайзер кухни») алгоритм WB распознаёт как спам и снижает релевантность.
        </p>

        <h2 style={styles.h2}>5 типичных ошибок в описании на Wildberries</h2>

        <h3 style={styles.h3}>Ошибка 1. Копипаст с сайта производителя</h3>
        <p style={styles.p}>
          Текст «Инновационный продукт нового поколения, разработанный с применением передовых технологий» не несёт никакой информации. Алгоритм это видит, покупатель — тем более.
        </p>

        <h3 style={styles.h3}>Ошибка 2. Описание без размеров и материалов</h3>
        <p style={styles.p}>
          Если в описании нет конкретных цифр — покупатель уходит к конкуренту, у которого они есть. Размеры, вес, материал, мощность — чем точнее, тем меньше возвратов и выше конверсия.
        </p>

        <h3 style={styles.h3}>Ошибка 3. Написано для SEO, не для человека</h3>
        <p style={styles.p}>
          «Купить органайзер для кухни недорого в Москве доставка Wildberries» — это не описание товара, это SEO-мусор. WB штрафует такие карточки и снижает их в выдаче.
        </p>

        <h3 style={styles.h3}>Ошибка 4. Нет CTA для перехода в характеристики</h3>
        <p style={styles.p}>
          В конце описания напишите одно предложение, которое направит покупателя к нужному действию: «Полный список размеров — в характеристиках ниже», «Смотрите фото 3 — там показана сборка».
        </p>

        <h3 style={styles.h3}>Ошибка 5. Описание не обновляется после изменений товара</h3>
        <p style={styles.p}>
          Если вы добавили новый цвет, изменили комплектацию или обновили упаковку — описание должно отражать актуальный товар. Несоответствие описания и реального товара = возвраты и негативные отзывы.
        </p>

        <h2 style={styles.h2}>Формула описания для Wildberries</h2>
        <p style={styles.p}>
          Мы проанализировали карточки с конверсией выше 5% в пяти разных категориях и вывели общую структуру:
        </p>
        <div style={{ padding: "16px 20px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 12, margin: "16px 0" }}>
          <p style={{ margin: "0 0 8px 0", fontWeight: 700, color: "#5b21b6" }}>Формула описания WB</p>
          <ol style={{ paddingLeft: 20, margin: 0 }}>
            <li style={styles.li}><strong>Что это + для кого</strong> — 1 предложение, главный запрос</li>
            <li style={styles.li}><strong>Конкретные характеристики</strong> — размеры, материал, комплектация</li>
            <li style={styles.li}><strong>Сценарии использования</strong> — 2–3 ситуации покупателя</li>
            <li style={styles.li}><strong>Снятие страхов</strong> — гарантия, соответствие фото, размерная сетка</li>
            <li style={styles.li}><strong>Переход к действию</strong> — 1 предложение, куда смотреть дальше</li>
          </ol>
        </div>

        <h2 style={styles.h2}>Пример переработки описания с результатами</h2>
        <p style={styles.p}>
          Один из наших клиентов — продавец в категории «Детская одежда» — обратился с проблемой: карточка лежала на 68-й позиции по запросу «боди для новорождённых» при хорошем рейтинге и цене ниже конкурентов.
        </p>
        <p style={styles.p}>
          Мы изменили только описание: добавили конкретные размеры (56–74), материал состав (95% хлопок, 5% эластан), уход за вещью (стирка при 40°C), убрали «водяные» фразы и добавили 11 целевых запросов из подсказок WB.
        </p>
        <p style={styles.p}>
          Через 3 недели карточка вышла на 19-е место по целевому запросу, конверсия выросла с 3,2% до 5,7%. Всё без рекламы и без изменения фото. Аналогичный результат — переработка описания для категории «Посуда»: с 54-й на 21-ю позицию за 5 недель.
        </p>

        <h2 style={styles.h2}>Чек-лист: описание товара для WB готово, если...</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>В первом абзаце есть главный ключевой запрос в точном вхождении</li>
          <li style={styles.li}>Указаны конкретные размеры, вес и состав материала</li>
          <li style={styles.li}>Есть минимум 2 сценария использования языком покупателя</li>
          <li style={styles.li}>Закрыты 2–3 типичных возражения (размер, качество, соответствие фото)</li>
          <li style={styles.li}>Длина 800–1500 символов (без воды и мусорных повторений)</li>
          <li style={styles.li}>Нет прямой рекламы, слоганов, превосходной степени без доказательств</li>
          <li style={styles.li}>Добавлены синонимы и смежные запросы (не менее 5–8 уникальных слов)</li>
          <li style={styles.li}>Описание актуально: совпадает с текущей комплектацией и фото</li>
          <li style={styles.li}>В конце — направление к следующему шагу (характеристики, фото)</li>
          <li style={styles.li}>Нет заглавных букв на весь текст (WB может снять такую карточку)</li>
          <li style={styles.li}>Нет ссылок на сайт, мессенджеры, Ozon — WB блокирует за это</li>
          <li style={styles.li}>Перепроверен через поиск WB: карточка находится по 3–5 целевым запросам</li>
        </ul>

        <h2 style={styles.h2}>Когда описание не поможет — и что нужно сделать в первую очередь</h2>
        <p style={styles.p}>
          Описание влияет на позиции в поиске, но если главное фото не цепляет — покупатель не кликает вообще. CTR в WB — первичная метрика. Если он ниже 1,5%, описание не имеет значения: карточку просто не открывают.
        </p>
        <p style={styles.p}>
          Проверьте такой сценарий: зайдите в аналитику WB, посмотрите CTR и конверсию карточки. Если CTR ниже 2% — начинайте с главного фото. Если CTR выше 2%, но конверсия ниже 3% — тогда переписывайте описание, заголовок и характеристики.
        </p>
        <p style={styles.p}>
          Обновить главное фото быстро и без пересъёмки позволяет{" "}
          <Link href="/app" style={{ color: "#7c3aed" }}>AI-генерация в Aiviso</Link>: загружаете исходник товара, выбираете сцену, получаете готовый кадр 900×1200 за 2 минуты. После обновления фото переходите к описанию — и результат будет ощутимее.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Хотите поднять конверсию карточки?</strong>{" "}
            Начните с главного фото —{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>попробуйте Aiviso бесплатно</Link>.
            {" "}13 кредитов на старте, первые 2 кадра готовы за 2 минуты. Потом переписывайте описание по чек-листу выше.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li style={{ marginBottom: 8 }}><Link href="/blog/seo-kartochki-wildberries" style={{ color: "#7c3aed" }}>SEO для карточки Wildberries: пошаговый гайд</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog/zagolovok-kartochki-wb-ozon" style={{ color: "#7c3aed" }}>Как написать заголовок карточки на WB и Ozon</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog/glavnoe-foto-kartochki" style={{ color: "#7c3aed" }}>Главное фото карточки: 8 правил первого слайда</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/blog" style={{ color: "#7c3aed" }}>Все статьи блога</Link></li>
          <li style={{ marginBottom: 8 }}><Link href="/" style={{ color: "#7c3aed" }}>Aiviso — AI-генерация фото для маркетплейсов</Link></li>
        </ul>
      </article>
    </>
  );
}
