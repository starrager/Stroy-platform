<template>
    <div class="sever-site">
      <header class="site-header">
        <div class="site-container header-inner">
          <a href="#" class="brand">
            <span class="brand-icon">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path :d="icons.triangle"/></svg>
            </span>
            <span>СеверСтрой</span>
          </a>
          <nav class="main-nav">
            <a href="#services">Услуги</a>
            <a href="#projects">Объекты</a>
            <a href="#equipment">Техника</a>
            <a href="#blog">Блог</a>
          </nav>
          <a href="#contact" class="btn btn-orange">Оставить заявку →</a>
        </div>
      </header>
  
      <main>
        <section class="main-hero">
          <div class="hero-copy">
            <div class="hero-copy-inner">
              <div class="overline">ГЕНПОДРЯД / САНКТ-ПЕТЕРБУРГ И ЛО</div>
              <h1>Строим объекты.<br>Отвечаем<br>за результат.</h1>
              <p>Выполняем земляные и монолитные работы, строим коммерческие и жилые объекты, предоставляем спецтехнику.</p>
              <div class="hero-actions">
                <a href="#contact" class="btn btn-orange">Оставить заявку →</a>
                <a href="#projects" class="hero-link">Смотреть объекты <span>↗</span></a>
              </div>
            </div>
          </div>
          <div class="hero-photo">
            <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2000&q=90" alt="Строительство объекта">
            <div class="photo-caption">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path :d="icons.pin"/></svg>
              Генподряд и собственный парк техники
            </div>
          </div>
        </section>
  
        <section class="services section" id="services">
          <div class="site-container">
            <div class="section-top">
              <div>
                <div class="section-label">01 / УСЛУГИ</div>
                <h2>Что мы делаем</h2>
              </div>
              <p class="section-description">Берём на себя отдельный этап или весь цикл строительства.</p>
            </div>
            <div class="services-grid">
              <article v-for="service in services" :key="service.number" class="service-card">
                <div class="service-top">
                  <svg class="service-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path :d="service.icon"/></svg>
                  <span class="service-number">{{ service.number }}</span>
                </div>
                <h3>{{ service.title }}</h3>
                <p>{{ service.description }}</p>
              </article>
            </div>
          </div>
        </section>
  
        <section class="projects section" id="projects">
          <div class="site-container">
            <div class="section-top">
              <div>
                <div class="section-label">02 / ПОРТФОЛИО</div>
                <h2>Выполненные объекты</h2>
              </div>
              <p class="section-description">Примеры работ на жилых и промышленных площадках в регионе.</p>
            </div>
            <div class="projects-grid">
              <article v-for="project in projects" :key="project.title" class="project-card">
                <div class="project-image">
                  <img :src="project.image" :alt="project.title">
                </div>
                <div class="project-info">
                  <div class="project-location">{{ project.location }}</div>
                  <h3>{{ project.title }}</h3>
                  <p>{{ project.description }}</p>
                </div>
              </article>
            </div>
          </div>
        </section>
  
        <section class="equipment section" id="equipment">
          <div class="site-container">
            <div class="section-top">
              <div>
                <div class="section-label">03 / РЕСУРСЫ</div>
                <h2>Собственный парк техники</h2>
              </div>
              <p class="section-description">Проверяем доступность на ваши даты и предлагаем подходящую машину.</p>
            </div>
            <div class="equipment-box">
              <div class="equipment-image">
                <img src="https://images.unsplash.com/photo-1580901368919-7738efb0f87e?auto=format&fit=crop&w=1200&q=85" alt="Строительная техника на объекте">
              </div>
              <div class="equipment-list">
                <div v-for="item in equipment" :key="item.name" class="equipment-item">
                  <svg class="equipment-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path :d="icons.truck"/></svg>
                  <strong>{{ item.name }}</strong>
                  <span class="equipment-count">{{ item.count }}</span>
                </div>
                <a href="#contact" class="btn btn-outline equipment-button">Запросить технику →</a>
              </div>
            </div>
          </div>
        </section>
  
        <section class="blog section" id="blog">
          <div class="site-container">
            <div class="section-top">
              <div>
                <div class="section-label">04 / БЛОГ</div>
                <h2>Заметки со стройплощадки</h2>
              </div>
              <p class="section-description">Практические материалы о подготовке проекта, сроках и технике.</p>
            </div>
            <div class="articles-grid">
              <article v-for="article in articles" :key="article.title" class="article-card">
                <div class="article-category">{{ article.category }}</div>
                <h3>{{ article.title }}</h3>
                <p>{{ article.description }}</p>
              </article>
            </div>
          </div>
        </section>
  
        <section class="contact-section" id="contact">
          <div class="site-container contact-inner">
            <div class="contact-copy">
              <div class="section-label">05 / СВЯЗАТЬСЯ С НАМИ</div>
              <h2>Расскажите<br>о своей задаче</h2>
              <p>Уточним объём, даты и адрес объекта. Вход в кабинет не нужен.</p>
              <div class="contact-note">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path :d="icons.lock"/></svg>
                Форма открыта для всех
              </div>
            </div>
            <form class="contact-form" @submit.prevent="submitRequest">
              <h3>Оставить заявку</h3>
              <div class="form-row">
                <label>
                  Имя *
                  <input v-model="name" type="text" placeholder="Как к вам обращаться" required>
                </label>
                <label>
                  Телефон *
                  <input v-model="phone" type="tel" placeholder="+7 (__) ___-__-__" required>
                </label>
              </div>
              <label>
                Задача
                <input v-model="task" type="text" placeholder="Вид работ, адрес и желаемые сроки">
              </label>
              <label class="consent">
                <input type="checkbox" required>
                <span>Согласен на обработку персональных данных</span>
              </label>
              <button type="submit" class="btn btn-orange submit-button">
                {{ sent ? 'Заявка отправлена ✓' : 'Отправить заявку →' }}
              </button>
            </form>
          </div>
        </section>
      </main>
  
      <footer class="site-footer">
        <div class="site-container footer-inner">
          <a href="#" class="brand footer-brand">
            <span class="brand-icon">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path :d="icons.triangle"/></svg>
            </span>
            <span>СеверСтрой</span>
          </a>
          <span class="footer-region">Санкт-Петербург и Ленинградская область</span>
          <span class="copyright">© СеверСтрой, 2026</span>
        </div>
      </footer>
    </div>
</template>
  
<script setup lang="ts">
import {ref} from 'vue'

const icons={
    layers:'M12 3 3 8l9 5 9-5z M3 13l9 5 9-5 M3 17.5l9 5 9-5',
    building:'M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16 M14 10h5a1 1 0 0 1 1 1v10 M3 21h18 M8 8h2 M8 12h2 M8 16h2',
    truck:'M2 6h12v11H2z M14 9h4l4 4v4h-8 M7 19.5a1.5 1.5 0 1 0 .01 0 M17 19.5a1.5 1.5 0 1 0 .01 0',
    triangle:'M12 3 2 20h20z M12 10v4 M12 17h.01',
    pin:'M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z M12 12a2 2 0 1 0 .01 0',
    lock:'M6 11h12v9H6z M8 11V8a4 4 0 0 1 8 0v3'
}

const services=[
    {number:'01',icon:icons.layers,title:'Земляные работы',description:'Разработка котлованов, планировка площадок и вывоз грунта.'},
    {number:'02',icon:icons.building,title:'Монолит и генподряд',description:'Фундаменты, каркасы и управление строительством до сдачи.'},
    {number:'03',icon:icons.truck,title:'Аренда спецтехники',description:'Экскаваторы, автокраны и самосвалы с операторами.'}
]

const projects=[
    {
        location:'САНКТ-ПЕТЕРБУРГ',
        title:'ЖК «Озерный»',
        description:'Монолитный каркас · 2025',
        image:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'
    },
    {
        location:'ЛЕНИНГРАДСКАЯ ОБЛАСТЬ',
        title:'Логистический парк «Янино»',
        description:'Земляные работы и фундамент · 2026',
        image:'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=85'
    }
]

const equipment=[
    {name:'Экскаваторы',count:'Ковш до 1,4 м³'},
    {name:'Автокраны',count:'Грузоподъёмность 25–50 т'},
    {name:'Самосвалы',count:'Кузов 12–20 м³'}
]

const articles=[
    {category:'ПОДГОТОВКА / 10 ДЕК.',title:'Что проверить до начала земляных работ',description:'Исходные данные, сети и доступ на участок.'},
    {category:'ПЛАНИРОВАНИЕ / 3 ДЕК.',title:'Что влияет на срок монолитных работ',description:'Погода, поставки бетона и график бригад.'},
    {category:'ТЕХНИКА / 25 НОЯ.',title:'Как выбрать автокран для объекта',description:'Груз, вылет стрелы и условия на площадке.'}
]

const name=ref('')
const phone=ref('')
const task=ref('')
const sent=ref(false)

function submitRequest(){
    if(!name.value||!phone.value)return
    sent.value=true
    name.value=''
    phone.value=''
    task.value=''
    setTimeout(()=>(sent.value=false),4000)
}
</script>

<style scoped>
.sever-site{
    width:100%;
    overflow:hidden;
    background:var(--background);
}
.hero-photo img,
.project-image img,
.equipment-image img{
    display:block;
    width:100%;
    height:100%;
    object-fit:cover;
}
.site-container{
    width:min(var(--container),calc(100% - 64px));
    margin:0 auto;
}
.site-header{
    height:80px;
    background:#faf9f6;
    position:relative;
    z-index:10;
}
.header-inner{
    height:100%;
    display:flex;
    align-items:center;
    justify-content:space-between;
}
.brand{
    display:flex;
    align-items:center;
    gap:10px;
    font-size:21px;
    font-weight:800;
}
.brand-icon{
    display:grid;
    place-items:center;
    width:36px;
    height:36px;
    border-radius:6px;
    background:var(--orange);
    color:white;
}
.main-nav{
    display:flex;
    gap:38px;
    align-items:center;
}
.main-nav a{
    font-size:17px;
    font-weight:700;
    transition:color .2s;
}
.main-nav a:hover{
    color:var(--orange);
}
.btn{
    min-height:48px;
    padding:0 24px;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    border-radius:7px;
    font-size:17px;
    font-weight:800;
    border:1px solid transparent;
    cursor:pointer;
    transition:.2s ease;
}
.btn-orange{
    background:var(--orange);
    color:white;
}
.btn-orange:hover{
    background:#e94e1b;
    transform:translateY(-2px);
}
.btn-outline{
    color:var(--dark);
    background:white;
    border-color:#e4e3df;
}
.btn-outline:hover{
    border-color:var(--orange);
    color:var(--orange);
}
.main-hero{
    min-height:560px;
    display:grid;
    grid-template-columns:41% 59%;
    background:var(--dark);
}
.hero-copy{
    display:flex;
    align-items:center;
    justify-content:flex-start;
    padding:65px 55px 65px max(32px,calc((100vw - var(--container)) / 2));
    color:white;
}
.hero-copy-inner{
    width:100%;
    max-width:570px;
}
.overline{
    color:#f18b61;
    font-size:15px;
    font-weight:800;
    letter-spacing:1.2px;
}
.hero-copy h1{
    margin-top:24px;
    font-size:clamp(38px,4vw,58px);
    line-height:1.08;
    letter-spacing:-2px;
    font-weight:800;
}
.hero-copy p{
    max-width:460px;
    margin-top:21px;
    color:#b6c0c6;
    font-size:19px;
    line-height:1.8;
}
.hero-actions{
    display:flex;
    align-items:center;
    flex-wrap:wrap;
    gap:25px;
    margin-top:29px;
}
.hero-link{
    color:white;
    font-size:16px;
    font-weight:700;
}
.hero-link span{
    margin-left:7px;
}
.hero-photo{
    min-width:0;
    position:relative;
    overflow:hidden;
}
.hero-photo img{
    position:absolute;
    inset:0;
    transition:transform .6s;
}
.hero-photo:hover img{
    transform:scale(1.025);
}
.photo-caption{
    position:absolute;
    bottom:20px;
    left:22px;
    display:flex;
    align-items:center;
    gap:8px;
    padding:12px 16px;
    background:#17232ee8;
    color:white;
    border-radius:6px;
    font-size:15px;
    font-weight:700;
}
.photo-caption svg{
    color:var(--orange);
}
.section{
    padding:72px 0;
}
.section-top{
    display:flex;
    justify-content:space-between;
    align-items:end;
    gap:25px;
    margin-bottom:27px;
}
.section-label{
    margin-bottom:9px;
    color:#d66b43;
    font-size:15px;
    font-weight:800;
    letter-spacing:1.1px;
}
.section-top h2{
    font-size:34px;
    font-weight:800;
    letter-spacing:-1.3px;
    line-height:1.2;
}
.section-description{
    max-width:360px;
    color:#8d969a;
    font-size:17px;
    line-height:1.7;
}
.services{
    background:#f8f7f3;
}
.services-grid{
    display:grid;
    grid-template-columns:repeat(3,1fr);
    gap:17px;
}
.service-card{
    min-height:160px;
    padding:25px 26px;
    background:#fff;
    border:1px solid #eeece7;
    border-radius:9px;
    transition:.25s;
}
.service-card:hover{
    transform:translateY(-5px);
    box-shadow:0 12px 30px #17232e0c;
}
.service-top{
    display:flex;
    justify-content:space-between;
    align-items:center;
}
.service-icon{
    color:var(--orange);
}
.service-number{
    color:#a7acae;
    font-size:15px;
}
.service-card h3{
    margin:17px 0 8px;
    font-size:20px;
    font-weight:800;
}
.service-card p{
    max-width:420px;
    color:#8b9396;
    font-size:16px;
    line-height:1.65;
}
.projects{
    background:#efeee8;
}
.projects-grid{
    display:grid;
    grid-template-columns:repeat(2,1fr);
    gap:19px;
}
.project-card{
    overflow:hidden;
    background:white;
    border:1px solid #e8e7e2;
    border-radius:9px;
    transition:.25s;
}
.project-card:hover{
    transform:translateY(-4px);
    box-shadow:0 14px 35px #17232e12;
}
.project-image{
    height:230px;
    overflow:hidden;
}
.project-image img{
    transition:transform .5s;
}
.project-card:hover .project-image img{
    transform:scale(1.04);
}
.project-info{
    padding:19px 22px 22px;
}
.project-location{
    margin-bottom:6px;
    color:#c16c49;
    font-size:14px;
    font-weight:800;
    letter-spacing:.7px;
}
.project-info h3{
    font-size:21px;
    font-weight:800;
}
.project-info p{
    margin-top:5px;
    color:#92999c;
    font-size:15px;
}
.equipment{
    background:#f8f7f3;
}
.equipment-box{
    min-height:220px;
    display:grid;
    grid-template-columns:44% 56%;
    overflow:hidden;
    border:1px solid #e8e7e2;
    background:white;
    border-radius:9px;
}
.equipment-image{
    min-height:220px;
    overflow:hidden;
}
.equipment-image img{
    transition:transform .5s;
}
.equipment-box:hover .equipment-image img{
    transform:scale(1.025);
}
.equipment-list{
    padding:22px 26px;
    display:flex;
    flex-direction:column;
    justify-content:center;
}
.equipment-item{
    min-height:46px;
    display:grid;
    grid-template-columns:28px 1fr auto;
    align-items:center;
    gap:10px;
    border-bottom:1px solid #efefed;
}
.equipment-icon{
    color:var(--orange);
}
.equipment-item strong{
    font-size:16px;
}
.equipment-count{
    color:#8e969a;
    font-size:14px;
}
.equipment-button{
    align-self:flex-start;
    margin-top:14px;
    min-height:40px;
    font-size:15px;
}
.blog{
    background:#efeee8;
}
.articles-grid{
    display:grid;
    grid-template-columns:repeat(3,1fr);
    gap:16px;
}
.article-card{
    min-height:115px;
    padding:22px 23px;
    background:#faf9f6;
    border:1px solid #ebeae5;
    border-radius:8px;
    transition:.2s;
}
.article-card:hover{
    background:white;
    transform:translateY(-4px);
}
.article-category{
    margin-bottom:10px;
    color:#c16c49;
    font-size:13px;
    font-weight:800;
    letter-spacing:.6px;
}
.article-card h3{
    font-size:18px;
    font-weight:800;
    line-height:1.5;
}
.article-card p{
    margin-top:7px;
    color:#8d9699;
    font-size:15px;
    line-height:1.5;
}
.contact-section{
    padding:65px 0;
    background:#ffe7da;
}
.contact-inner{
    display:grid;
    grid-template-columns:.9fr 1.1fr;
    align-items:center;
    gap:70px;
}
.contact-copy h2{
    margin:15px 0;
    font-size:39px;
    line-height:1.12;
    letter-spacing:-1.5px;
    font-weight:800;
}
.contact-copy > p{
    max-width:440px;
    color:#8d827c;
    font-size:17px;
    line-height:1.8;
}
.contact-note{
    display:flex;
    align-items:center;
    gap:8px;
    margin-top:22px;
    color:#bc704e;
    font-size:15px;
    font-weight:700;
}
.contact-form{
    padding:28px;
    background:white;
    border:1px solid #f0ddd3;
    border-radius:10px;
}
.contact-form h3{
    margin-bottom:19px;
    font-size:22px;
    font-weight:800;
}
.contact-form label{
    display:flex;
    flex-direction:column;
    gap:7px;
    margin-bottom:14px;
    color:#626b70;
    font-size:14px;
    font-weight:700;
}
.form-row{
    display:grid;
    grid-template-columns:1fr 1fr;
    gap:13px;
}
.contact-form input:not([type='checkbox']){
    width:100%;
    height:46px;
    padding:0 13px;
    outline:none;
    background:#faf9f6;
    border:1px solid #e8e6e1;
    border-radius:5px;
    color:var(--dark);
    font-size:15px;
    transition:border-color .2s;
}
.contact-form input:focus{
    border-color:var(--orange);
}
.contact-form input::placeholder{
    color:#a5aaab;
}
.contact-form .consent{
    flex-direction:row;
    align-items:center;
    gap:8px;
    margin:5px 0 17px;
    font-size:14px;
    font-weight:500;
}
.consent input{
    accent-color:var(--orange);
}
.submit-button{
    min-height:44px;
    font-size:15px;
}
.site-footer{
    min-height:76px;
    background:var(--dark);
    color:white;
}
.footer-inner{
    min-height:76px;
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:20px;
}
.footer-brand{
    font-size:17px;
}
.footer-brand .brand-icon{
    width:30px;
    height:30px;
}
.footer-region,
.copyright{
    color:#a7b0b6;
    font-size:14px;
}
@media (min-width:1600px){
    .main-hero{
        min-height:620px;
    }
    .project-image{
        height:270px;
    }
}
@media (max-width:1000px){
    .site-container{
        width:calc(100% - 48px);
    }
    .main-hero{
        grid-template-columns:45% 55%;
        min-height:470px;
    }
    .hero-copy{
        padding:40px 25px 40px 24px;
    }
    .hero-copy h1{
        font-size:39px;
    }
    .section{
        padding:60px 0;
    }
    .project-image{
        height:190px;
    }
    .contact-inner{
        gap:35px;
    }
}
@media (max-width:700px){
    .site-container{
        width:calc(100% - 36px);
    }
    .site-header{
        height:70px;
    }
    .brand{
        font-size:18px;
    }
    .brand-icon{
        width:31px;
        height:31px;
    }
    .main-nav{
        display:none;
    }
    .header-inner > .btn{
        min-height:40px;
        padding:0 13px;
        font-size:14px;
    }
    .main-hero{
        display:flex;
        flex-direction:column;
    }
    .hero-copy{
        padding:55px 22px;
    }
    .hero-copy h1{
        font-size:clamp(38px,9vw,48px);
    }
    .hero-copy p{
        font-size:17px;
    }
    .hero-photo{
        height:300px;
    }
    .section{
        padding:48px 0;
    }
    .section-top{
        display:block;
        margin-bottom:23px;
    }
    .section-top h2{
        font-size:28px;
    }
    .section-description{
        margin-top:12px;
        font-size:16px;
    }
    .services-grid,
    .projects-grid,
    .articles-grid{
        grid-template-columns:1fr;
        gap:12px;
    }
    .service-card{
        min-height:140px;
    }
    .project-image{
        height:220px;
    }
    .equipment-box{
        grid-template-columns:1fr;
    }
    .equipment-image{
        min-height:220px;
    }
    .equipment-list{
        padding:18px;
    }
    .contact-section{
        padding:50px 0;
    }
    .contact-inner{
        grid-template-columns:1fr;
        gap:25px;
    }
    .contact-copy h2{
        font-size:34px;
    }
    .contact-form{
        padding:20px;
    }
    .form-row{
        grid-template-columns:1fr;
        gap:0;
    }
    .footer-inner{
        padding:20px 0;
        flex-wrap:wrap;
    }
    .footer-region{
        order:3;
        width:100%;
    }
}
@media (max-width:380px){
    .hero-actions{
        align-items:flex-start;
        flex-direction:column;
        gap:18px;
    }
    .hero-photo{
        height:230px;
    }
    .section-top h2{
        font-size:25px;
    }
}
</style>