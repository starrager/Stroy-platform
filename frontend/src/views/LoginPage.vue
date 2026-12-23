<template>
    <div class="auth-page">
        <aside class="auth-aside">
            <div class="auth-brand">
                <div class="auth-logo">▧</div>
                <span>СтройКонтур</span>
            </div>

            <div class="aside-content">
                <div class="aside-label">
                    <span></span>
                    ЕДИНАЯ ПЛАТФОРМА ДЛЯ СТРОИТЕЛЬСТВА
                </div>

                <h1>
                    Управляйте<br>
                    строительством<br>
                    <span>из одного места.</span>
                </h1>

                <p class="aside-description">
                    Заявки, объекты, техника и команда —
                    всё под контролем в единой цифровой
                    системе управления бизнесом.
                </p>

                <div class="aside-features">
                    <div class="feature-item">
                        <div class="feature-icon">▤</div>
                        <div>
                            <strong>Управление заявками</strong>
                            <span>Вся работа с клиентами в одном месте</span>
                        </div>
                    </div>

                    <div class="feature-item">
                        <div class="feature-icon">▧</div>
                        <div>
                            <strong>Контроль объектов</strong>
                            <span>Этапы, сроки и прогресс строительства</span>
                        </div>
                    </div>

                    <div class="feature-item">
                        <div class="feature-icon">⚙</div>
                        <div>
                            <strong>Управление ресурсами</strong>
                            <span>Техника, бригады и материалы</span>
                        </div>
                    </div>
                </div>

                <div class="aside-panel">
                    <div class="aside-panel-title">Всё в одном окне</div>
                    <div class="aside-panel-text">
                        Заявки, этапы, техника, бригады и склад —
                        доступны сразу после входа.
                    </div>
                </div>
            </div>

            <div class="aside-footer">
                <span>© СтройКонтур, 2026</span>
                <span>Цифровое управление строительством</span>
            </div>
        </aside>

        <main class="auth-main">
            <div class="auth-main-top">
                <span>Ещё нет аккаунта?</span>
                <a href="#">Запросить доступ <span>↗</span></a>
            </div>

            <div class="login-wrapper">
                <div class="login-heading">
                    <div class="login-icon">↗</div>
                    <div class="login-welcome">С возвращением!</div>
                    <h2>Войти в аккаунт</h2>
                    <p>Введите данные для доступа к рабочему кабинету.</p>
                </div>

                <form class="login-form" @submit.prevent="">
                    <div class="form-group">
                        <label for="email">Электронная почта</label>
                        <div class="input-wrapper">
                            <span class="input-icon">✉</span>
                            <input
                                id="email"
                                v-model="email"
                                type="email"
                                placeholder="name@company.ru"
                                autocomplete="username"
                            >
                        </div>
                    </div>

                    <div class="form-group">
                        <div class="label-row">
                            <label for="password">Пароль</label>
                            <a href="#">Забыли пароль?</a>
                        </div>

                        <div class="input-wrapper">
                            <span class="input-icon">♙</span>
                            <input
                                id="password"
                                v-model="password"
                                :type="showPassword ? 'text' : 'password'"
                                placeholder="Введите пароль"
                                autocomplete="current-password"
                            >
                            <button
                                type="button"
                                class="password-toggle"
                                @click="showPassword = !showPassword"
                            >
                                {{ showPassword ? 'Скрыть' : 'Показать' }}
                            </button>
                        </div>
                    </div>

                    <div class="form-options">
                        <label class="remember-label">
                            <input v-model="remember" type="checkbox">
                            <span class="custom-checkbox"></span>
                            Запомнить меня
                        </label>
                    </div>

                    <div v-if="error" class="login-error">
                        {{ error }}
                    </div>

                    <button
                        type="submit"
                        class="login-submit"
                        :disabled="loading"
                        @click="login()"
                    >
                        {{ loading ? 'Выполняется вход...' : 'Войти в аккаунт' }}
                        <span v-if="!loading">→</span>
                    </button>
                </form>

                <div class="login-divider">
                    <span>БЕЗОПАСНЫЙ ДОСТУП</span>
                </div>

                <div class="security-note">
                    <div class="security-icon">♧</div>
                    <div>
                        <strong>Ваши данные защищены</strong>
                        <p>
                            Безопасное подключение и индивидуальный
                            доступ к рабочему пространству компании.
                        </p>
                    </div>
                </div>

                <div class="login-bottom">
                    <span>Проблемы со входом?</span>
                    <a href="mailto:support@example.com">Связаться с поддержкой</a>
                </div>
            </div>

            <div class="auth-copyright">
                © 2026 СтройКонтур. Все права защищены.
                <div>
                    <a href="#">Политика конфиденциальности</a>
                    <a href="#">Условия использования</a>
                </div>
            </div>
        </main>
    </div>
</template>

<script setup lang="ts">
import {ref} from 'vue'
import {useRouter} from 'vue-router'
import axios from 'axios'

const router=useRouter()
const email=ref<string>('')
const password=ref<string>('')
const remember=ref<boolean>(true)
const showPassword=ref<boolean>(false)
const loading=ref<boolean>(false)
const error=ref<string>('')

const login=async()=>{
    try{
        const response=await axios.post('http://localhost:5178/login',{email:email.value,password:password.value})

        localStorage.setItem('token',response.data.token)
        router.push('/interface')
    }catch(error){
        console.log(error)
        alert('Error login')
    }
}
</script>

<style scoped>
.auth-page{
    min-height:100vh;
    display:grid;
    grid-template-columns:1.08fr .92fr;
    background:#fff;
    font-family:'Manrope',sans-serif;
    color:#202b35;
}
.auth-aside{
    min-height:100vh;
    display:flex;
    flex-direction:column;
    padding:29px 7%;
    background:#17232e;
    color:white;
    overflow:hidden;
    position:relative;
}
.auth-brand{
    display:flex;
    align-items:center;
    gap:10px;
    font-size:18px;
    font-weight:800;
}
.auth-logo{
    width:33px;
    height:33px;
    display:grid;
    place-items:center;
    background:#ff642f;
    border-radius:6px;
    color:white;
    font-size:19px;
}
.aside-content{
    width:100%;
    max-width:610px;
    margin:auto;
    padding:55px 0 30px;
}
.aside-label{
    display:flex;
    align-items:center;
    gap:9px;
    color:#ff926e;
    font-size:13px;
    font-weight:800;
    letter-spacing:1px;
}
.aside-label span{
    width:20px;
    height:2px;
    background:#ff642f;
}
.aside-content h1{
    margin-top:24px;
    font-size:clamp(32px,3.2vw,48px);
    line-height:1.16;
    font-weight:800;
    letter-spacing:-1.7px;
}
.aside-content h1 span{
    color:#ff754b;
}
.aside-description{
    max-width:470px;
    margin-top:19px;
    color:#aab6c0;
    font-size:17px;
    line-height:1.8;
}
.aside-features{
    display:grid;
    gap:17px;
    margin-top:30px;
}
.feature-item{
    display:flex;
    align-items:center;
    gap:13px;
}
.feature-icon{
    width:42px;
    height:42px;
    display:grid;
    place-items:center;
    flex-shrink:0;
    border:1px solid #354450;
    border-radius:8px;
    background:#24323e;
    color:#ff8156;
    font-size:20px;
}
.feature-item > div:last-child{
    display:flex;
    flex-direction:column;
    gap:4px;
}
.feature-item strong{
    font-size:16px;
    font-weight:700;
}
.feature-item span{
    color:#8e9da8;
    font-size:14px;
}
.aside-panel{
    margin-top:34px;
    padding:18px 20px;
    border:1px solid #354450;
    border-radius:10px;
    background:#1f2c38;
}
.aside-panel-title{
    color:#ff8156;
    font-size:14px;
    font-weight:800;
    letter-spacing:.4px;
    text-transform:uppercase;
}
.aside-panel-text{
    margin-top:8px;
    color:#aab6c0;
    font-size:15px;
    line-height:1.6;
}
.aside-footer{
    display:flex;
    justify-content:space-between;
    gap:10px;
    padding-top:18px;
    border-top:1px solid #35414b;
    color:#81909b;
    font-size:13px;
}
.auth-main{
    min-height:100vh;
    display:flex;
    flex-direction:column;
    justify-content:space-between;
    padding:29px 7%;
    background:#fff;
}
.auth-main-top{
    display:flex;
    justify-content:flex-end;
    align-items:center;
    gap:9px;
    color:#8d969d;
    font-size:15px;
}
.auth-main-top a,
.label-row a,
.login-bottom a{
    color:#f15d2c;
    text-decoration:none;
    font-weight:700;
}
.auth-main-top a:hover,
.label-row a:hover,
.login-bottom a:hover{
    text-decoration:underline;
}
.login-wrapper{
    width:100%;
    max-width:420px;
    margin:45px auto;
}
.login-icon{
    width:45px;
    height:45px;
    display:grid;
    place-items:center;
    margin-bottom:25px;
    background:#fff0e9;
    color:#ff642f;
    border-radius:10px;
    font-size:25px;
}
.login-welcome{
    color:#f16a3b;
    font-size:15px;
    font-weight:800;
    margin-bottom:9px;
}
.login-heading h2{
    font-size:29px;
    font-weight:800;
    letter-spacing:-.8px;
}
.login-heading p{
    margin-top:9px;
    color:#909aa1;
    font-size:16px;
    line-height:1.6;
}
.login-form{
    margin-top:32px;
}
.form-group{
    margin-bottom:21px;
}
.form-group label,
.label-row label{
    display:block;
    margin-bottom:9px;
    color:#36434c;
    font-size:15px;
    font-weight:800;
}
.label-row{
    display:flex;
    justify-content:space-between;
    align-items:center;
}
.label-row a{
    margin-bottom:9px;
    font-size:14px;
}
.input-wrapper{
    height:50px;
    display:flex;
    align-items:center;
    gap:11px;
    padding:0 14px;
    border:1px solid #e5e9ec;
    border-radius:7px;
    background:#fff;
    transition:.2s;
}
.input-wrapper:focus-within{
    border-color:#ff784d;
    box-shadow:0 0 0 3px #ff642f12;
}
.input-icon{
    color:#9da8ae;
    font-size:19px;
}
.input-wrapper input{
    flex:1;
    width:0;
    height:100%;
    border:none;
    outline:none;
    background:transparent;
    color:#27343d;
    font-size:16px;
}
.input-wrapper input::placeholder{
    color:#b2bbc0;
}
.password-toggle{
    border:none;
    background:transparent;
    color:#8a969d;
    font-size:14px;
    font-weight:600;
}
.form-options{
    margin-top:2px;
    margin-bottom:24px;
}
.remember-label{
    display:flex;
    align-items:center;
    gap:9px;
    color:#77838a;
    font-size:15px;
    cursor:pointer;
}
.remember-label input{
    position:absolute;
    opacity:0;
}
.custom-checkbox{
    width:18px;
    height:18px;
    display:grid;
    place-items:center;
    border:1px solid #dce1e4;
    border-radius:4px;
    background:white;
}
.remember-label input:checked + .custom-checkbox{
    border-color:#ff642f;
    background:#ff642f;
}
.remember-label input:checked + .custom-checkbox::after{
    content:'✓';
    color:white;
    font-size:13px;
}
.login-submit{
    width:100%;
    height:50px;
    display:flex;
    justify-content:center;
    align-items:center;
    gap:12px;
    border:none;
    border-radius:7px;
    background:#ff642f;
    color:white;
    font-size:16px;
    font-weight:800;
    transition:.2s;
}
.login-submit:hover{
    background:#e95220;
    transform:translateY(-1px);
}
.login-submit:disabled{
    opacity:.7;
    cursor:wait;
}
.login-error{
    margin-bottom:15px;
    padding:12px;
    border-radius:6px;
    background:#fff0ed;
    color:#d54d37;
    font-size:15px;
}
.login-divider{
    position:relative;
    margin:30px 0;
    text-align:center;
}
.login-divider::before{
    content:'';
    position:absolute;
    left:0;
    right:0;
    top:50%;
    height:1px;
    background:#edf0f1;
}
.login-divider span{
    position:relative;
    padding:0 12px;
    background:white;
    color:#a1aab0;
    font-size:13px;
    font-weight:800;
    letter-spacing:1px;
}
.security-note{
    display:flex;
    align-items:flex-start;
    gap:12px;
    padding:16px;
    border:1px solid #edf0f1;
    border-radius:8px;
    background:#fafbfb;
}
.security-icon{
    width:36px;
    height:36px;
    display:grid;
    place-items:center;
    flex-shrink:0;
    border-radius:7px;
    background:#eaf6ef;
    color:#37986b;
    font-size:19px;
}
.security-note strong{
    color:#3a464e;
    font-size:15px;
}
.security-note p{
    margin-top:5px;
    color:#929da4;
    font-size:14px;
    line-height:1.6;
}
.login-bottom{
    display:flex;
    justify-content:center;
    flex-wrap:wrap;
    gap:5px;
    margin-top:28px;
    color:#939da4;
    font-size:14px;
}
.login-bottom a{
    font-size:14px;
}
.auth-copyright{
    display:flex;
    justify-content:space-between;
    flex-wrap:wrap;
    gap:10px;
    color:#a1aab0;
    font-size:13px;
}
.auth-copyright div{
    display:flex;
    gap:16px;
}
.auth-copyright a{
    color:#89949b;
    text-decoration:none;
}
@media (max-width:1100px){
    .auth-page{
        grid-template-columns:1fr 1fr;
    }
    .auth-aside{
        padding:25px 6%;
    }
    .auth-main{
        padding:25px 6%;
    }
    .aside-content h1{
        font-size:35px;
    }
}
@media (max-width:760px){
    .auth-page{
        display:block;
    }
    .auth-aside{
        display:none;
    }
    .auth-main{
        min-height:100vh;
        padding:23px 22px;
    }
    .login-wrapper{
        max-width:440px;
        margin:auto;
    }
    .auth-copyright{
        justify-content:center;
        text-align:center;
    }
}
@media (max-width:400px){
    .auth-main-top{
        font-size:13px;
    }
    .login-heading h2{
        font-size:25px;
    }
    .auth-copyright div{
        justify-content:center;
        flex-wrap:wrap;
    }
}
</style>