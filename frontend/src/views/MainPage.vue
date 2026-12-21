<template>
  <div class="site">
    <header class="header">
      <div class="container header-inner">
        <a href="#" class="logo">
          <span class="logo-icon">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
              <path d="M4 11l8-6 8 6v9H4z M10 20v-5h4v5" />
            </svg>
          </span>
          <span>СтройКонтур</span>
        </a>

        <nav class="navigation">
          <a href="#features">Возможности</a>
          <a href="#interface">Интерфейс</a>
          <a href="#tariffs">Тарифы</a>
        </nav>

        <a href="#contact" class="button button-orange">Запросить демо →</a>
      </div>
    </header>

    <main>
      <section class="hero container" id="interface">
        <div class="hero-content">
          <div class="eyebrow">ПЛАТФОРМА ДЛЯ СТРОИТЕЛЬНЫХ КОМПАНИЙ</div>

          <h1>
            Заявки, объекты<br />
            и техника —<br />
            в одном кабинете
          </h1>

          <p>
            Ведите стройку от первого звонка до сдачи объекта.
            СтройКонтур показывает, где нужно принять решение уже сегодня.
          </p>

          <div class="hero-buttons">
            <a href="#contact" class="button button-orange">Запросить демо →</a>
            <a href="#features" class="button button-outline">▷&nbsp; Посмотреть интерфейс</a>
          </div>

          <div class="hero-note">✓ Для руководителя, диспетчера и прораба</div>
        </div>

        <div class="hero-visual">
          <div class="frame-label">РАБОЧИЙ КАБИНЕТ / ОБЗОР</div>

          <div class="dashboard">
            <aside class="dashboard-sidebar">
              <div class="dash-brand">▧ СтройКонтур</div>
              <div class="dash-company">СеверСтрой</div>
              <div class="dash-section">РАБОЧИЙ КАБИНЕТ</div>
              <div
                v-for="(item, i) in menu"
                :key="item"
                class="dash-menu"
                :class="{ active: i === 0 }"
              >
                <i></i>{{ item }}
              </div>
            </aside>

            <div class="dashboard-main">
              <div class="dash-top">
                <span>Кабинет / <b>Обзор</b></span>
                <span class="dash-actions">
                  <span class="dash-new">+ Новая заявка</span>
                  <span class="dash-user">Ирина Соколова</span>
                </span>
              </div>

              <div class="dash-heading">
                <div>
                  <h3>Обзор бизнеса</h3>
                  <small>Суббота, 19 декабря 2026 · СеверСтрой</small>
                </div>
                <span class="dash-date">1–19 дек. 2026</span>
              </div>

              <div class="stats">
                <div v-for="s in stats" :key="s.label" class="stat">
                  <small>{{ s.label }}</small>
                  <strong>{{ s.value }}</strong>
                  <span>{{ s.note }}</span>
                </div>
              </div>

              <div class="dash-panels">
                <div class="panel">
                  <h4>Динамика заявок</h4>
                  <svg class="chart" viewBox="0 0 260 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#ff642d" stop-opacity=".28" />
                        <stop offset="100%" stop-color="#ff642d" stop-opacity="0" />
                      </linearGradient>
                    </defs>
                    <path :d="areaPath" fill="url(#area)" />
                    <path :d="linePath" fill="none" stroke="#ff642d" stroke-width="1.6" vector-effect="non-scaling-stroke" />
                  </svg>
                  <div class="chart-labels">
                    <span>1 дек.</span><span>7</span><span>13</span><span>19</span>
                  </div>
                </div>

                <div class="panel">
                  <h4>Воронка заявок</h4>
                  <div v-for="f in funnel" :key="f.label" class="funnel-item">
                    <span>{{ f.label }}</span>
                    <strong>{{ f.value }}</strong>
                    <div class="progress"><i :style="{ width: f.width + '%' }"></i></div>
                  </div>
                </div>
              </div>

              <div class="attention-title">Требует внимания</div>
              <div class="attention">
                <div v-for="a in attention" :key="a.title" class="attention-card">
                  <div>
                    <b>{{ a.title }}</b>
                    <small>{{ a.hint }}</small>
                  </div>
                  <strong>{{ a.count }}</strong>
                </div>
              </div>

              <div class="panel dash-table">
                <h4>Последние заявки</h4>
                <div class="table-row table-head">
                  <span>Номер</span><span>Заявка</span><span>Статус</span>
                  <span>Ответственный</span><span>Создана</span><span>Следующий шаг</span>
                </div>
                <div v-for="r in requests" :key="r.id" class="table-row">
                  <span>{{ r.id }}</span>
                  <span>{{ r.title }}</span>
                  <span class="status" :class="r.cls">{{ r.status }}</span>
                  <span>{{ r.owner }}</span>
                  <span>{{ r.date }}</span>
                  <span>{{ r.next }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="features section" id="features">
        <div class="container">
          <div class="section-label">01 / РАБОЧИЙ СЦЕНАРИЙ</div>
          <div class="section-heading">
            <h2>От заявки до сдачи объекта</h2>
            <p>Каждый участник видит свои задачи,<br />а руководитель — общую картину.</p>
          </div>

          <div class="steps-grid">
            <article v-for="step in steps" :key="step.number" class="step-card">
              <div class="step-top">
                <svg class="step-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path :d="step.icon" />
                </svg>
                <span>{{ step.number }}</span>
              </div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="tariffs section" id="tariffs">
        <div class="container">
          <div class="section-label">02 / ТАРИФЫ</div>

          <div class="section-heading">
            <h2>Тарифы под размер команды</h2>
            <p>Количество сотрудников и доступные<br />модули указаны сразу.</p>
          </div>

          <div class="tariff-grid">
            <article
              v-for="tariff in tariffs"
              :key="tariff.name"
              class="tariff-card"
              :class="{ popular: tariff.popular }"
            >
              <div class="tariff-header">
                <div>
                  <h3>{{ tariff.name }}</h3>
                  <p>{{ tariff.subtitle }}</p>
                </div>
                <span v-if="tariff.popular" class="popular-label">ПОПУЛЯРНЫЙ</span>
              </div>

              <div class="price">{{ tariff.price }} ₽ <small>/ мес.</small></div>

              <div class="tariff-divider"></div>

              <strong class="employees">{{ tariff.employees }}</strong>

              <ul>
                <li v-for="feature in tariff.features" :key="feature">
                  <span>✓</span> {{ feature }}
                </li>
              </ul>

              <a
                href="#contact"
                class="button"
                :class="tariff.popular ? 'button-orange' : 'button-outline'"
              >
                Запросить демо →
              </a>
            </article>
          </div>

          <p class="tariff-note">
            Стоимость указана за компанию в месяц. Разница между тарифами — в лимите команды и составе модулей.
          </p>
        </div>
      </section>

      <section class="cta" id="contact">
        <div class="container">
          <div class="section-label">03 / ДЕМОНСТРАЦИЯ</div>
          <h2>Посмотрите СтройКонтур на своих задачах</h2>
          <p>
            Разберём ваш рабочий процесс и покажем, как вести заявки,
            объекты и ресурсы в одном кабинете.
          </p>

          <form class="cta-form" @submit.prevent="submitForm">
            <input v-model="name" type="text" placeholder="Ваше имя" required />
            <input v-model="email" type="email" placeholder="Рабочая почта" required />
            <button type="submit" class="button button-orange">Запросить демо →</button>
          </form>

          <p class="cta-note">
            {{ sent
              ? 'Спасибо! Мы свяжемся с вами в ближайшее время.'
              : 'Отправляя запрос, вы соглашаетесь на обработку контактных данных.' }}
          </p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container footer-inner">
        <a href="#" class="logo">
          <span class="logo-icon">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
              <path d="M4 11l8-6 8 6v9H4z M10 20v-5h4v5" />
            </svg>
          </span>
          <span>СтройКонтур</span>
        </a>
        <span>Управление строительным бизнесом</span>
        <span>© СтройКонтур, 2026</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import {ref} from 'vue'

const steps=[
    {
        number:'01',
        icon:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z M14 3v5h5 M9 13h6 M9 17h6',
        title:'Принять заявку',
        description:'Диспетчер фиксирует запрос и назначает ответственного.'
    },
    {
        number:'02',
        icon:'M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16 M14 10h5a1 1 0 0 1 1 1v10 M3 21h18 M8 8h2 M8 12h2 M8 16h2',
        title:'Запустить объект',
        description:'Прораб планирует этапы, сроки и задачи для бригад.'
    },
    {
        number:'03',
        icon:'M2 6h12v11H2z M14 9h4l4 4v4h-8 M7 19.5a1.5 1.5 0 1 0 .01 0 M17 19.5a1.5 1.5 0 1 0 .01 0',
        title:'Выделить ресурсы',
        description:'Бронируйте технику, резервируйте материалы и сверяйте сметы.'
    },
    {
        number:'04',
        icon:'M4 20V4 M4 20h16 M9 16v-5 M14 16V8 M19 16v-3',
        title:'Сдать объект',
        description:'Закройте этапы и оцените результат по аналитике.'
    }
]

const tariffs=[
    {
        name:'Старт',
        subtitle:'Для небольшой бригады',
        price:'4 900',
        employees:'До 10 сотрудников',
        features:[
            'Заявки, объекты и бригады',
            'Базовый дашборд',
            'Публичная форма заявки'
        ]
    },
    {
        name:'Команда',
        subtitle:'Для нескольких объектов',
        price:'12 900',
        employees:'До 35 сотрудников',
        features:[
            'Всё из тарифа «Старт»',
            'Техника, склад и сметы',
            'Воронка и аналитика ресурсов'
        ],
        popular:true
    },
    {
        name:'Компания',
        subtitle:'Для подрядчиков с филиалами',
        price:'24 900',
        employees:'До 100 сотрудников',
        features:[
            'Всё из тарифа «Команда»',
            'Расширенные роли и права',
            'Доступ к API'
        ]
    }
]

const menu=['Обзор','Заявки','Объекты','Техника','Бригады','Склад','Сметы','Аналитика']

const stats=[
    {label:'Новые заявки',value:'128',note:'↑ 18% к 1–19 ноября'},
    {label:'Конверсия в договор',value:'28,1%',note:'36 из 128 заявок'},
    {label:'Активные объекты',value:'12',note:'3 этапа просрочены'},
    {label:'Загрузка техники',value:'76%',note:'↑ 8 п. п. к 1–19 ноября'}
]

const funnel=[
    {label:'Получено',value:128,width:100},
    {label:'Квалифицировано',value:96,width:75},
    {label:'Смета отправлена',value:62,width:48},
    {label:'Договор заключён',value:36,width:28}
]

const attention=[
    {title:'Без ответственного',hint:'Назначить ответственных',count:7},
    {title:'Просроченные этапы',hint:'Посмотреть этапы',count:3},
    {title:'Конфликты бронирования',hint:'Проверить брони',count:2}
]

const requests=[
    {id:'№ 128',title:'Земляные работы · ЖК «Северный»',status:'Новая',cls:'orange',owner:'Не назначен',date:'19 дек., 08:42',next:'Назначить'},
    {id:'№ 127',title:'Аренда крана · БЦ «Маяк»',status:'В работе',cls:'blue',owner:'Антон Морозов',date:'18 дек., 16:18',next:'Подтвердить даты'},
    {id:'№ 126',title:'Бетонные работы · склад «Восток»',status:'Смета отправлена',cls:'green',owner:'Ольга Петрова',date:'18 дек., 11:05',next:'Связаться 21 дек.'}
]

const chartPoints=[
    [0,70],[20,55],[40,78],[60,50],[80,62],[100,40],[120,58],
    [140,35],[160,52],[180,30],[200,46],[220,22],[240,40],[260,18]
]
const linePath='M'+chartPoints.map(p=>p.join(',')).join(' L')
const areaPath=`${linePath} L260,100 L0,100 Z`

const name=ref('')
const email=ref('')
const sent=ref(false)

function submitForm(){
    sent.value=true
    name.value=''
    email.value=''
}
</script>

<style scoped>
.site{
    overflow-x:hidden;
}
.container{
    width:var(--container);
    margin:0 auto;
}
.header{
    height:76px;
    background:var(--light);
}
.header-inner,
.footer-inner{
    height:100%;
    display:flex;
    align-items:center;
    justify-content:space-between;
}
.logo{
    display:flex;
    align-items:center;
    gap:9px;
    font-size:19px;
    font-weight:800;
}
.logo-icon{
    display:grid;
    place-items:center;
    width:30px;
    height:30px;
    color:white;
    background:var(--orange);
    border-radius:7px;
}
.navigation{
    display:flex;
    gap:35px;
    font-size:16px;
    font-weight:700;
}
.navigation a:hover{
    color:var(--orange);
}
.button{
    display:inline-flex;
    justify-content:center;
    align-items:center;
    min-height:43px;
    padding:0 20px;
    border-radius:7px;
    font-size:16px;
    font-weight:800;
    border:1px solid transparent;
    cursor:pointer;
    transition:0.2s ease;
}
.button-orange{
    color:white;
    background:var(--orange);
}
.button-orange:hover{
    background:#e84f1c;
    transform:translateY(-2px);
}
.button-outline{
    color:var(--dark);
    background:transparent;
    border-color:#d9d9d5;
}
.button-outline:hover{
    border-color:var(--orange);
    color:var(--orange);
}
.hero{
    min-height:570px;
    display:grid;
    grid-template-columns:0.85fr 1.15fr;
    align-items:center;
    gap:40px;
    padding-top:30px;
    padding-bottom:60px;
    justify-items:stretch;
}
.hero-content{
    max-width:none;
    justify-self:stretch;
    text-align:left;
}
.eyebrow,
.section-label{
    color:#d56a40;
    font-size:14px;
    font-weight:800;
    letter-spacing:1.3px;
}
.eyebrow{
    display:flex;
    align-items:center;
    gap:10px;
}
.eyebrow::before{
    content:'';
    width:18px;
    height:2px;
    background:var(--orange);
}
.hero h1{
    margin-top:22px;
    font-size:clamp(36px,4vw,56px);
    line-height:1.12;
    letter-spacing:-2px;
    font-weight:800;
}
.hero-content>p{
    max-width:460px;
    margin-top:20px;
    color:#727a80;
    font-size:18px;
    line-height:1.7;
}
.hero-buttons{
    display:flex;
    flex-wrap:wrap;
    gap:10px;
    margin-top:26px;
}
.hero-note{
    margin-top:22px;
    font-size:15px;
    color:#879087;
}
.hero-visual{
    min-width:0;
    margin-right:calc(-1 * (100vw - var(--container)) / 2);
    padding:22px 0 0 22px;
    background:
        linear-gradient(#ffffff0a 1px,transparent 1px) 0 0 / 28px 28px,
        linear-gradient(90deg,#ffffff0a 1px,transparent 1px) 0 0 / 28px 28px,
        var(--dark);
    border-radius:14px 0 0 14px;
    overflow:hidden;
    justify-self:stretch;
    width:calc(100% + (100vw - var(--container)) / 2);
}
.frame-label{
    display:flex;
    align-items:center;
    gap:10px;
    margin-bottom:14px;
    color:#d9dee2;
    font-size:13px;
    font-weight:800;
    letter-spacing:1.3px;
}
.frame-label::before{
    content:'';
    width:18px;
    height:2px;
    background:var(--orange);
}
.dashboard{
    display:flex;
    height:400px;
    overflow:hidden;
    background:white;
    border-radius:10px 0 0 0;
}
.dashboard-sidebar{
    width:120px;
    flex-shrink:0;
    padding:14px 8px;
    background:var(--dark);
    color:white;
}
.dash-brand{
    font-size:14px;
    font-weight:800;
    margin-bottom:14px;
}
.dash-company{
    padding:7px;
    margin-bottom:12px;
    font-size:12px;
    background:#263440;
    border-radius:5px;
}
.dash-section{
    margin-bottom:6px;
    font-size:10px;
    letter-spacing:1px;
    color:#6f7c88;
}
.dash-menu{
    display:flex;
    align-items:center;
    gap:6px;
    padding:7px 6px;
    margin-bottom:3px;
    font-size:12px;
    color:#aeb8c2;
    border-radius:4px;
}
.dash-menu i{
    width:9px;
    height:9px;
    border:1px solid currentColor;
    border-radius:2px;
}
.dash-menu.active{
    color:white;
    background:#30404e;
}
.dashboard-main{
    min-width:0;
    flex:1;
    padding:10px 14px;
    background:#fafaf8;
    overflow:hidden;
}
.dash-top,
.dash-heading,
.dash-actions{
    display:flex;
    align-items:center;
    justify-content:space-between;
}
.dash-top{
    font-size:11px;
    color:#89939d;
    padding-bottom:8px;
    border-bottom:1px solid #edf0f1;
}
.dash-actions{
    gap:6px;
}
.dash-new{
    padding:4px 7px;
    color:white;
    background:var(--orange);
    border-radius:3px;
    font-size:11px;
}
.dash-user{
    padding:4px 7px;
    background:white;
    border:1px solid #eceeef;
    border-radius:3px;
    font-size:11px;
}
.dash-heading{
    margin:10px 0;
}
.dash-heading h3{
    font-size:18px;
}
.dash-heading small{
    font-size:10px;
    color:#9aa1a7;
}
.dash-date{
    font-size:11px;
    padding:5px 7px;
    background:white;
    border:1px solid #e8e8e8;
    border-radius:4px;
}
.stats{
    display:grid;
    grid-template-columns:repeat(4,1fr);
    gap:6px;
}
.stat{
    padding:8px;
    background:white;
    border:1px solid #eceeef;
    border-radius:5px;
}
.stat small,
.stat strong,
.stat span{
    display:block;
}
.stat small{
    font-size:10.5px;
    color:#879099;
}
.stat strong{
    margin:3px 0;
    font-size:19px;
}
.stat span{
    font-size:10px;
    color:#269b69;
}
.dash-panels{
    display:grid;
    grid-template-columns:1.5fr 1fr;
    gap:8px;
    margin-top:8px;
}
.panel{
    min-width:0;
    padding:9px;
    background:white;
    border:1px solid #eceeef;
    border-radius:6px;
}
.panel h4{
    font-size:12px;
    margin-bottom:7px;
}
.chart{
    display:block;
    width:100%;
    height:70px;
    border-bottom:1px solid #eceeef;
}
.chart-labels{
    display:flex;
    justify-content:space-between;
    margin-top:4px;
    font-size:10px;
    color:#9299a0;
}
.funnel-item{
    display:grid;
    grid-template-columns:1fr auto;
    gap:2px;
    margin-bottom:6px;
    font-size:11px;
}
.progress{
    grid-column:1 / -1;
    height:5px;
    background:#f0f0ef;
    border-radius:3px;
    overflow:hidden;
}
.progress i{
    display:block;
    height:100%;
    background:var(--orange);
}
.attention-title{
    margin:9px 0 5px;
    font-size:13px;
    font-weight:800;
}
.attention{
    display:grid;
    grid-template-columns:repeat(3,1fr);
    gap:6px;
}
.attention-card{
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding:7px 8px;
    background:white;
    border:1px solid #eceeef;
    border-radius:5px;
}
.attention-card b,
.attention-card small{
    display:block;
}
.attention-card b{
    font-size:10.5px;
}
.attention-card small{
    font-size:9px;
    color:#9aa1a7;
}
.attention-card strong{
    color:var(--orange);
    font-size:14px;
}
.dash-table{
    margin-top:8px;
}
.table-row{
    display:grid;
    grid-template-columns:0.5fr 2fr 1fr 1.1fr 1fr 1.2fr;
    gap:5px;
    align-items:center;
    padding:5px 2px;
    font-size:10px;
    border-bottom:1px solid #f0f0ef;
}
.table-head{
    color:#9299a0;
}
.status{
    padding:2px 5px;
    width:fit-content;
    border-radius:3px;
}
.status.green{
    background:#e5f5ec;
    color:#23955d;
}
.status.blue{
    background:#e7effb;
    color:#4874bd;
}
.status.orange{
    background:#fff0e5;
    color:#d56a40;
}
.section{
    padding:70px 0;
}
.features{
    background:#efeee8;
}
.section-heading{
    display:flex;
    justify-content:space-between;
    align-items:end;
    gap:20px;
    margin:15px 0 30px;
}
.section-heading h2,
.cta h2{
    font-size:clamp(25px,3vw,36px);
    letter-spacing:-1.2px;
}
.section-heading p{
    font-size:15px;
    line-height:1.7;
    color:#92999c;
}
.steps-grid{
    display:grid;
    grid-template-columns:repeat(4,1fr);
    gap:14px;
}
.step-card{
    background:#fafaf8;
    padding:22px;
    border-radius:8px;
    transition:0.2s;
}
.step-card:hover{
    transform:translateY(-5px);
    box-shadow:0 10px 25px #17232e0c;
}
.step-top{
    display:flex;
    justify-content:space-between;
    align-items:center;
    color:#a5a9a7;
    font-size:14px;
}
.step-icon{
    color:var(--orange);
}
.step-card h3{
    margin:20px 0 10px;
    font-size:20px;
}
.step-card p{
    font-size:15px;
    line-height:1.7;
    color:#92999c;
}
.tariffs{
    background:var(--light);
}
.tariff-grid{
    display:grid;
    grid-template-columns:repeat(3,1fr);
    gap:14px;
}
.tariff-card{
    padding:25px;
    background:white;
    border:1px solid #e9e9e5;
    border-radius:9px;
}
.tariff-card.popular{
    background:var(--dark);
    color:white;
    border-color:var(--dark);
}
.tariff-header{
    display:flex;
    align-items:flex-start;
    justify-content:space-between;
    gap:10px;
}
.tariff-header h3{
    font-size:22px;
}
.tariff-header p{
    margin-top:5px;
    font-size:14px;
    color:#9ba1a5;
}
.popular-label{
    color:white;
    background:var(--orange);
    font-size:11px;
    font-weight:800;
    padding:4px 6px;
    border-radius:3px;
}
.price{
    font-size:32px;
    font-weight:800;
    margin:24px 0 15px;
}
.price small{
    font-size:15px;
    font-weight:500;
    color:#9ba1a5;
}
.tariff-divider{
    height:1px;
    background:#e9e9e5;
    margin-bottom:18px;
}
.popular .tariff-divider{
    background:#39434c;
}
.employees{
    font-size:15px;
}
.tariff-card ul{
    list-style:none;
    margin:16px 0 22px;
    min-height:80px;
}
.tariff-card li{
    margin-bottom:12px;
    font-size:16px;
    line-height:1.5;
    color:#838b91;
}
.tariff-card.popular li{
    color:#c3cbd1;
}
.tariff-card li span{
    color:var(--orange);
    margin-right:6px;
}
.tariff-note{
    margin-top:20px;
    font-size:13px;
    color:#999f9f;
}
.cta{
    padding:75px 0;
    background:var(--dark);
    color:white;
}
.cta h2{
    margin:17px 0 14px;
}
.cta p{
    max-width:600px;
    color:#aeb8c2;
    font-size:17px;
    line-height:1.8;
}
.cta-form{
    display:flex;
    flex-wrap:wrap;
    gap:10px;
    margin-top:26px;
}
.cta-form input{
    width:240px;
    height:47px;
    padding:0 14px;
    color:white;
    background:#263440;
    border:1px solid #3b4853;
    border-radius:6px;
    outline:none;
    font-size:15px;
}
.cta-form input:focus{
    border-color:var(--orange);
}
.cta-form input::placeholder{
    color:#aeb8c2;
}
.cta p.cta-note{
    margin-top:16px;
    font-size:13px;
    color:#8793a0;
}
.footer{
    height:75px;
    background:var(--light);
}
.footer-inner{
    font-size:14px;
    color:#92999c;
}
@media (max-width:1000px){
    .hero{
        grid-template-columns:1fr;
        gap:35px;
    }
    .hero-visual{
        width:100%;
        margin-right:0;
        padding-right:22px;
        border-radius:14px;
        justify-self:stretch;
    }
    .dashboard{
        border-radius:10px;
    }
    .steps-grid{
        grid-template-columns:repeat(2,1fr);
    }
}
@media (max-width:700px){
    .container{
        width:calc(100% - 32px);
    }
    .header{
        height:65px;
    }
    .navigation{
        display:none;
    }
    .header .button{
        min-height:37px;
        padding:0 11px;
        font-size:13px;
    }
    .hero{
        padding-top:40px;
        padding-bottom:45px;
    }
    .hero h1{
        font-size:39px;
    }
    .hero-buttons{
        flex-direction:column;
        align-items:stretch;
    }
    .hero-visual{
        padding:14px 0 0 14px;
        border-radius:14px;
    }
    .dashboard-sidebar{
        display:none;
    }
    .stats{
        grid-template-columns:repeat(2,1fr);
    }
    .dash-panels,
    .attention{
        grid-template-columns:1fr;
    }
    .section{
        padding:50px 0;
    }
    .section-heading{
        display:block;
    }
    .section-heading p{
        margin-top:12px;
    }
    .steps-grid,
    .tariff-grid{
        grid-template-columns:1fr;
    }
    .cta-form input,
    .cta-form button{
        width:100%;
    }
    .footer{
        height:auto;
        padding:22px 0;
    }
    .footer-inner{
        flex-wrap:wrap;
        gap:15px;
    }
}
</style>