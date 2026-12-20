import type { Metadata } from "next";
import Link from "next/link";

const SLUG = "test-5-sekund-kartochka-marketpleys";
const TITLE = "Тест 5 секунд для карточки: как проверить её глазами покупателя";
const DATE = "2026-12-20";

export const metadata: Metadata = {
  title: "Тест 5 секунд для карточки товара на WB и Ozon — Aiviso",
  description:
    "Как за 15 минут проверить карточку на Wildberries и Ozon глазами покупателя: 5 вопросов, тест на смартфоне, чек-лист из 14 пунктов и кейс с ростом CTR.",
  alternates: { canonical: `/blog/${SLUG}` },
  openGraph: {
    title: "Тест 5 секунд для карточки товара на маркетплейсе",
    description: "Проверка карточки глазами покупателя: 5 вопросов, тест на смартфоне и чек-лист из 14 пунктов.",
    url: `/blog/${SLUG}`,
    type: "article",
    locale: "ru_RU",
  },
  keywords: [
    "проверка карточки товара",
    "тест карточки wildberries",
    "как улучшить карточку ozon",
    "ctr карточки товара",
    "главное фото карточки",
    "аудит карточки за 15 минут",
    "карточка товара на смартфоне",
    "конверсия карточки маркетплейс",
  ],
};

const ARTICLE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description:
    "Быстрая проверка карточки WB и Ozon глазами покупателя: тест 5 секунд, 5 вопросов, проверка на смартфоне и чек-лист из 14 пунктов.",
  image: "https://aiviso.ru/og.png",
  datePublished: DATE,
  dateModified: DATE,
  author: { "@type": "Organization", name: "Aiviso", url: "https://aiviso.ru/about" },
  publisher: {
    "@type": "Organization",
    name: "Aiviso",
    logo: { "@type": "ImageObject", url: "https://aiviso.ru/logo.png" },
  },
  mainEntityOfPage: `https://aiviso.ru/blog/${SLUG}`,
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
      name: "Тест 5 секунд для карточки",
      item: `https://aiviso.ru/blog/${SLUG}`,
    },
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
  link: { color: "#7c3aed", textDecoration: "underline" } as React.CSSProperties,
};

export default function Page() {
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
          <span style={{ color: "#1f2937" }}>Тест 5 секунд для карточки</span>
        </nav>

        <h1 style={{ fontSize: "clamp(28px, 6vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "8px 0 12px", lineHeight: 1.15 }}>
          Тест 5 секунд для карточки: как проверить её глазами покупателя
        </h1>
        <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 32 }}>Обновлено 20 декабря 2026 · Aiviso</p>

        <p style={{ fontSize: 18, lineHeight: 1.65, color: "#374151", marginBottom: 32 }}>
          Покупатель в листинге решает, открывать карточку или нет, за 2–5 секунд. Вы смотрите на
          своё фото неделями и уже ничего не замечаете. Ниже — способ проверить карточку так, как её
          видит чужой человек: 15 минут, телефон и пять вопросов.
        </p>

        <h2 style={styles.h2}>Почему «глаз замыливается» и что с этим делать</h2>
        <p style={styles.p}>
          Селлер знает про товар всё: размер, материал, комплектацию, для кого он. Покупатель не знает
          ничего. Он листает выдачу с телефона, видит 8–10 карточек на экране и принимает решение
          по одному маленькому кадру размером примерно 3 × 4 сантиметра.
        </p>
        <p style={styles.p}>
          Поэтому первая проверка карточки — не по чек-листу, а «вслепую». Вы показываете карточку
          человеку, который не видел её раньше, и задаёте всего пять вопросов. Всё остальное
          (SEO, характеристики, цена) важно, но сначала нужно пройти этот фильтр: без клика остальные
          блоки никто не прочитает. Подробнее о том, как считать клики, в статье про{" "}
          <Link href="/blog/ctr-kartochki-wb-ozon" style={styles.link}>CTR карточки на WB и Ozon</Link>.
        </p>

        <h2 style={styles.h2}>Как провести тест: инструкция на 15 минут</h2>
        <h3 style={styles.h3}>Шаг 1. Найдите трёх тестеров</h3>
        <p style={styles.p}>
          Подойдут знакомые, которые покупают на маркетплейсах, но не в вашей нише: коллега, сосед,
          родственник. Продавцы из той же категории не подходят — они смотрят как конкуренты, а не как
          покупатели. Трёх человек достаточно: если двое из трёх споткнулись об одно и то же, это системная проблема.
        </p>
        <h3 style={styles.h3}>Шаг 2. Откройте выдачу на смартфоне</h3>
        <p style={styles.p}>
          Не карточку, а именно листинг по вашему главному запросу. Найдите свой товар среди
          конкурентов и дайте тестеру телефон на 5 секунд. Затем заберите телефон и задайте вопросы.
          Больше 60% трафика на WB и Ozon приходит с мобильных, поэтому проверка на мониторе
          ничего не покажет: на компьютере фото выглядит крупнее и мелкий текст читается.
        </p>
        <h3 style={styles.h3}>Шаг 3. Задайте пять вопросов</h3>
        <ol style={{ paddingLeft: 24, margin: "8px 0" }}>
          <li style={styles.li}><strong>Что это за товар?</strong> Ответ должен прозвучать сразу и без «ну, кажется…».</li>
          <li style={styles.li}><strong>Для кого он и для чего?</strong> Если тестер называет не ту задачу, фото вводит в заблуждение.</li>
          <li style={styles.li}><strong>Чем он отличается от соседних?</strong> Если ответа нет, вы выглядите как все.</li>
          <li style={styles.li}><strong>Сколько штук в комплекте и какого размера?</strong> Это главная причина вопросов в чате и возвратов.</li>
          <li style={styles.li}><strong>Нажали бы вы на эту карточку?</strong> И почему да или нет, своими словами.</li>
        </ol>
        <p style={styles.p}>
          Записывайте ответы дословно. Фраза «а что это вообще такое?» стоит дороже десяти часов
          аналитики: она показывает, где именно фото не справляется.
        </p>

        <h2 style={styles.h2}>Что искать на первом слайде</h2>
        <p style={styles.p}>
          Главный кадр работает в миниатюре. Уменьшите своё фото до размера превью в листинге
          (примерно 150 × 200 пикселей) и посмотрите на него с расстояния вытянутой руки.
        </p>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Проверка</th>
              <th style={styles.th}>Хороший результат</th>
              <th style={styles.th}>Тревожный сигнал</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>Доля товара в кадре</td>
              <td style={styles.tdAccent}><strong>70–85% площади</strong></td>
              <td style={styles.td}>Товар занимает меньше половины кадра</td>
            </tr>
            <tr>
              <td style={styles.td}>Читаемость текста</td>
              <td style={styles.tdAccent}><strong>1–2 крупные надписи</strong></td>
              <td style={styles.td}>Текст мельче 24 пикселей или больше 3 строк</td>
            </tr>
            <tr>
              <td style={styles.td}>Контраст с фоном</td>
              <td style={styles.tdAccent}><strong>Силуэт видно сразу</strong></td>
              <td style={styles.td}>Белый товар на светлом фоне, тёмный на тёмном</td>
            </tr>
            <tr>
              <td style={styles.td}>Лишние элементы</td>
              <td style={styles.tdAccent}><strong>Не более одного акцента</strong></td>
              <td style={styles.td}>Стикеры, рамки, значки, водяные знаки</td>
            </tr>
            <tr>
              <td style={styles.td}>Формат</td>
              <td style={styles.tdAccent}><strong>3:4, 900 × 1200</strong></td>
              <td style={styles.td}>Квадрат или растянутое фото с полями</td>
            </tr>
          </tbody>
        </table>
        <p style={styles.p}>
          Если интересно, как строить первый слайд с нуля, у нас есть отдельный разбор —{" "}
          <Link href="/blog/glavnoe-foto-kartochki" style={styles.link}>8 правил главного фото</Link>.
        </p>

        <h2 style={styles.h2}>Конкурентное окружение: проверка в контексте</h2>
        <p style={styles.p}>
          Карточка не существует в вакууме. Она соседствует в выдаче с девятью другими, и
          покупатель сравнивает их одним взглядом. Сделайте скриншот листинга и выделите три цвета,
          которые доминируют в первых 20 карточках. Если у всех белый фон и синий акцент, ваша
          белая карточка с синим акцентом растворится. Если у всех серый фон, тёплый цветной фон
          даст контраст.
        </p>
        <p style={styles.p}>
          Не копируйте самого сильного конкурента: выберите отличие, которое не нарушает правила
          площадки. Правила по фону и размерам собраны в статье про{" "}
          <Link href="/blog/wb-vs-ozon-foto-trebovaniya" style={styles.link}>фото для WB и Ozon</Link>.
        </p>

        <h2 style={styles.h2}>Второй и третий слайды: тест на «понятность за 10 секунд»</h2>
        <p style={styles.p}>
          Если покупатель открыл карточку, у вас есть ещё около 10 секунд, чтобы он остался. Пролистайте
          первые три слайда и проверьте последовательность:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}><strong>Слайд 1</strong> отвечает «что это» и цепляет внимание.</li>
          <li style={styles.li}><strong>Слайд 2</strong> отвечает «почему именно этот»: главное преимущество, цифра, сравнение.</li>
          <li style={styles.li}><strong>Слайд 3</strong> отвечает «как выглядит в жизни»: lifestyle, масштаб, руки, интерьер.</li>
        </ul>
        <p style={styles.p}>
          Частая ошибка — поставить на второй слайд таблицу размеров или сертификат. Покупатель,
          который ещё не решил, нужен ли ему товар, не будет вчитываться в таблицу. Размеры идут
          на 4–5 слайд, а сертификаты — в конец. Порядок слайдов подробно разобран в{" "}
          <Link href="/blog/kontent-plan-kartochki-tovara" style={styles.link}>контент-плане карточки</Link>.
        </p>

        <h2 style={styles.h2}>Кейс: три правки за один вечер</h2>
        <p style={styles.p}>
          Селлер продаёт органайзеры для хранения в шкафу на Wildberries. Карточка стояла на 31-й
          позиции по основному запросу, CTR был 1,9% при среднем по категории около 3%. Селлер
          провёл тест с тремя знакомыми. Результаты:
        </p>
        <ul style={styles.ul}>
          <li style={styles.li}>Два из трёх тестеров назвали товар «коробкой для обуви», хотя это органайзер для свитеров.</li>
          <li style={styles.li}>Никто не заметил, что в комплекте 3 штуки: надпись «Набор 3 шт.» была набрана мелким серым шрифтом.</li>
          <li style={styles.li}>Все трое сказали, что на фото «не понятно, какого размера».</li>
        </ul>
        <p style={styles.p}>
          За вечер он внёс три правки: поставил на главное фото сам органайзер со свитерами внутри
          вместо пустой коробки, вынес «3 шт.» крупным шрифтом в левый верхний угол и добавил на
          второй слайд шкаф с размерной подписью. Через 10 дней CTR вырос с 1,9% до 3,4%, а через
          3 недели карточка поднялась с 31-го на 14-е место без рекламы. Конверсия в заказ
          при этом почти не изменилась: до правок она была около 3,1%, после — около 3,3%.
          То есть рост дали именно клики, а не цена или скидки.
        </p>
        <p style={styles.p}>
          Обратите внимание на порядок: тест занял 15 минут, правки — один вечер, а потратил он
          в итоге меньше, чем заказал бы одну консультацию стороннего специалиста.
        </p>

        <h2 style={styles.h2}>Пять проблем, которые тест находит чаще всего</h2>
        <h3 style={styles.h3}>Товар не узнаётся</h3>
        <p style={styles.p}>
          Крупный план детали вместо всего изделия, нестандартный ракурс, товар в упаковке. Для
          тестера это набор форм. Решение: на первом слайде всегда показывайте товар целиком, в
          привычном ракурсе, а детали уносите на 4–6 слайды.
        </p>
        <h3 style={styles.h3}>Непонятно, сколько штук и какого размера</h3>
        <p style={styles.p}>
          Это самая частая находка. Покупатель видит одну кружку, а в комплекте шесть, или наоборот.
          В первом случае вы теряете клики, во втором получаете возвраты по причине «не соответствует
          описанию». Количество и размер выносите на фото крупно и один раз. Как возвраты связаны с
          фото, мы разбирали в статье про{" "}
          <Link href="/blog/vozvrat-tovarov-foto" style={styles.link}>возвраты на Wildberries и Ozon</Link>.
        </p>
        <h3 style={styles.h3}>Слишком много текста на слайде</h3>
        <p style={styles.p}>
          Если тестер не может пересказать слайд одной фразой, текста слишком много. Рабочее правило:
          одна мысль на слайд, заголовок до 5 слов, не больше трёх пунктов под ним. Остальное
          переносится в описание и характеристики.
        </p>
        <h3 style={styles.h3}>Фон и товар сливаются</h3>
        <p style={styles.p}>
          Бежевая сумка на кремовой стене, серые наушники на серой поверхности. На большом
          экране это выглядит стильно, в миниатюре силуэт пропадает. Меняйте фон на контрастный
          или добавляйте мягкую тень и подсветку края.
        </p>
        <h3 style={styles.h3}>Фото не совпадает с ожиданием цены</h3>
        <p style={styles.p}>
          Дорогой товар, снятый на кухонном столе при жёлтом свете, воспринимается дешевле своей цены.
          Покупатель не формулирует это словами, он просто листает дальше. Если тестер оценил товар
          дешевле реальной цены в полтора раза и больше, работать нужно со светом, фоном и чистотой
          кадра, а не с текстом.
        </p>

        <h2 style={styles.h2}>Чек-лист: 14 пунктов проверки карточки</h2>
        <p style={styles.p}>Пройдите по списку, отмечая пункты с ответом «нет». Каждый «нет» — задача на неделю.</p>
        <ul style={styles.ul}>
          <li style={styles.li}>Незнакомый человек называет товар правильно за 3 секунды.</li>
          <li style={styles.li}>Назначение товара понятно без чтения текста.</li>
          <li style={styles.li}>Товар занимает 70–85% площади главного кадра.</li>
          <li style={styles.li}>В превью 150 × 200 пикселей читается любая надпись на фото.</li>
          <li style={styles.li}>Фон контрастирует с товаром и отличается от большинства соседей в выдаче.</li>
          <li style={styles.li}>Количество в комплекте указано крупно на первом или втором слайде.</li>
          <li style={styles.li}>Размер можно оценить без таблицы: рядом рука, предмет для масштаба или размерная подпись.</li>
          <li style={styles.li}>На втором слайде одно главное преимущество, а не пять.</li>
          <li style={styles.li}>На третьем слайде товар показан в использовании.</li>
          <li style={styles.li}>На слайдах не больше 3 строк текста и 2 акцентных цветов.</li>
          <li style={styles.li}>Все фото в формате 3:4 (900 × 1200), без белых полей по бокам.</li>
          <li style={styles.li}>Заголовок на карточке совпадает с тем, что показано на фото.</li>
          <li style={styles.li}>Карточка проверена на телефоне с экраном 6 дюймов и обычной яркостью.</li>
          <li style={styles.li}>Тест повторяется после каждой замены главного фото.</li>
        </ul>

        <h2 style={styles.h2}>Как не потерять результат: фиксируйте, что меняли</h2>
        <p style={styles.p}>
          После правок не меняйте больше одного элемента в неделю, иначе непонятно, что сработало.
          Ведите простую таблицу: дата, что изменили, CTR до, CTR через 7 дней. Если CTR не вырос
          за 10–14 дней при стабильном трафике, откатывайте или тестируйте другой вариант. Как
          организовать такую проверку, мы писали в материале про{" "}
          <Link href="/blog/ab-test-kartochki-marketpleys" style={styles.link}>A/B тест карточки</Link>.
        </p>
        <p style={styles.p}>
          Самое долгое в этой работе — получить новые кадры. Для варианта «товар в использовании»
          вместо пересъёмки можно загрузить одно исходное фото в Aiviso и получить несколько
          вариантов сцены и фона за пару минут, а потом выбрать тот, который лучше прошёл тест на людях.
        </p>

        <div style={{ marginTop: 48, padding: "20px 24px", background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "#5b21b6" }}>
            <strong>Проверьте свою карточку сегодня.</strong>{" "}
            Откройте{" "}
            <Link href="/app" style={{ color: "#7c3aed", textDecoration: "underline" }}>кабинет Aiviso</Link>
            {" "}и сделайте 2–3 варианта главного кадра из одного фото. Затем покажите их тестерам и
            оставьте тот, который узнают за 3 секунды. Другие материалы для селлеров собраны в{" "}
            <Link href="/blog" style={{ color: "#7c3aed", textDecoration: "underline" }}>блоге</Link>
            , а общая информация о сервисе — на{" "}
            <Link href="/" style={{ color: "#7c3aed", textDecoration: "underline" }}>главной странице</Link>.
          </p>
        </div>

        <hr style={{ margin: "48px 0 24px", border: 0, borderTop: "1px solid #e5e7eb" }} />
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: "#6b7280" }}>Читайте также:</h3>
        <ul style={{ listStyle: "none", padding: 0, fontSize: 14 }}>
          <li><Link href="/blog/glavnoe-foto-kartochki" style={{ color: "#7c3aed" }}>Главное фото карточки: 8 правил первого слайда</Link></li>
          <li><Link href="/blog/oshibki-foto-tovara" style={{ color: "#7c3aed" }}>7 ошибок с фото товара, которые режут продажи</Link></li>
          <li><Link href="/blog/audit-kartochki-tovara" style={{ color: "#7c3aed" }}>Аудит карточки товара за 30 минут</Link></li>
        </ul>
      </article>
    </>
  );
}
