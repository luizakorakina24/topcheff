(function () {
    'use strict';

    const translations = {
        ru: {
            // Общие
            logo_text: 'Доставка <br>комплексного питания',
            address: 'Краснодар ул.Черкасская, 26',
            schedule: 'Без выходных и праздников',
            callback_btn: 'Обратный звонок',
            nav_home: 'Главная',
            nav_promo: 'Акции',
            nav_menu: 'Меню',
            nav_services: 'Услуги',
            nav_jobs: 'Вакансии',
            breadcrumbs_home: 'Главная',
            footer_privacy: 'Политика конфиденциальности',
            footer_agreement: 'Согласие на обработку персональных данных',
            footer_copyright: 'ООО «TopChef», 2022–2026',
            contact_form_title: 'Заказать звонок',
            placeholder_name: 'Представьтесь, пожалуйста',
            placeholder_phone: '+7 (___) ___-__-__',
            contact_call_title: 'Звоните',
            contact_write_title: 'Пишите',
            // Главная
            hero_subtitle: 'Ежедневная',
            hero_title: 'Доставка вкусных обедов',
            hero_price: 'Бесплатная доставка от 5 порций',
            hero_list_1: 'Комплексные обеды от 250 р',
            hero_list_2: 'Первые блюда от 60 р',
            hero_list_3: 'Салаты от 55 р',
            hero_list_4: 'Вторые блюда от 150 р',
            hero_btn: 'Меню',
            promo_title: 'Акции',
            promo_link: 'Подробнее',
            promo_card_1: 'Скидка 10 %<br>в День Рождения',
            promo_card_2: 'Скидка 10 %<br>на самовывоз',
            promo_card_3: 'Накопительная скидка<br>постоянным клиентам',
            promo_desc_1: 'Приобретите вместе с TopChef',
            promo_desc_2: 'Заберите с собой дешевле !',
            promo_desc_3: 'Мы рады каждому !',
            menu_title: 'Меню для каждого',
            menu_link: 'Смотреть всё меню',
            menu_standart: 'Стандарт',
            menu_business: 'Бизнес',
            menu_premium: 'Премиум',
            menu_standart_1: 'Классическая упаковка',
            menu_standart_2: 'Выход 680 гр.',
            menu_standart_3: 'Доставка от 10 порций - бесплатно',
            menu_business_1: 'Элитная упаковка',
            menu_business_2: 'Выход 750 гр.',
            menu_business_3: 'Доставка от 7 порций - бесплатно',
            menu_premium_1: 'Элитная упаковка',
            menu_premium_2: 'Выход 900 гр.',
            menu_premium_3: 'Свежая выпечка',
            menu_premium_4: 'Доставка от 5 порций - бесплатно',
            menu_choose: 'Выбрать',
            price_250: '250 р',
            price_350: '350 р',
            price_450: '450 р',
            offer_title: 'Мы предлагаем',
            offer_link: 'Смотреть все услуги',
            offer_who_title: 'Кому подойдет',
            offer_btn: 'Заказать',
            offer_btn_2: 'Рассчитать кейтеринг',
            trust_title: 'Нам доверяют',
            trust_1_title: 'Собственная доставка',
            trust_1_desc: 'У нас свой штат курьеров, поэтому доставка бесплатно: Стандарт от 10, Бизнес от 7, Премиум от 5 порций',
            trust_2_title: 'Уникальная упаковка',
            trust_2_desc: 'Для сохранения изначального вкуса и тепла всех наших продуктов, мы используем уникальную упаковку.',
            trust_3_title: 'Продуманное меню',
            trust_3_desc: 'Мы внимательно следим за рецептурой каждого нашего блюда, чтобы они были не только вкусными и полезными',
            trust_4_title: 'Проверенная продукция',
            trust_4_desc: 'Закупаем не только у фермеров, но и у проверенных поставщиков, таких как Metro C&C, Мегафуд, Мираторг и др.',
            how_title: 'Как это работает',
            how_1_title: 'Выбирайте меню',
            how_1_desc: 'На выбор Стандарт, Бизнес или Премиум.',
            how_2_title: 'Согласовываете доставку',
            how_2_desc: 'Мы привезем ваш обед с 9:00 до 20:00 по предварительному заказу',
            how_3_title: 'Наслаждаетесь обедом',
            how_3_desc: 'Ваш обед готов и привезен в срок. Приятного аппетита !',
            contact_title: 'Хотите связаться ?',
            jobs_title: 'Вакансии',
            jobs_link: 'Смотреть все',
            jobs_1_title: 'Повара',
            jobs_1_desc: 'Чтобы доставлять вкусные обеды, их нужно сначала приготовить. Поэтому мы ждем поваров в нашу команду для приготовления по настоящему крутых ланчей. Давайте создавать вместе !',
            jobs_2_title: 'Курьеры',
            jobs_2_desc: 'А для того, чтобы доставить эти обеды, нужны не менее важные люди - курьеры. Приглашаем в нашу команду быстрых и внимательных, чтобы наши обеды всегда оставались свежими и горячими.',
            jobs_3_title: 'Админы',
            jobs_3_desc: 'Обеды поставляются постоянно, и для этого нужен тот, кто будет контролировать передачу со стороны. Ждем вас в команде ответственных, чтобы делать наших клиентов счастливыми.',
            jobs_4_title: 'Помощник повара',
            jobs_4_desc: 'Незаменимые помощники, без них работа бы постоянно останавливалась. Ждем в команду, для осуществления лучших рецептов. От вас требуется только желание работать.',
            // Услуги
            services_hero_title: 'Доставка обедов, кейтеринг и фуршеты в Краснодаре',
            services_hero_desc: 'Доставка комплексных обедов, питание для организаций и кейтеринг на мероприятия. Работаем по Краснодару и краю, оформление заказа онлайн за 2 минуты.',
            services_hero_btn: 'Оформить заказ',
            services_hero_call: 'Позвонить',
            catering_title: 'Кейтеринг и фуршеты',
            catering_intro: 'Готовим и привозим еду на свадьбы, корпоративы, дни рождения, открытия и городские фестивали. Работаем от 20 до 500 персон — с выездом на площадку: привозим, сервируем и убираем.',
            how_order_title: 'Как оформить заказ',
            how_order_1_title: 'Оставляете заявку',
            how_order_1_desc: 'Заполняете форму ниже — выбираете тип услуги, дату, количество порций и оставляете контакт. Или звоните по телефону.',
            how_order_2_title: 'Согласовываем детали',
            how_order_2_desc: 'Менеджер связывается в течение рабочего дня, уточняет меню, адрес, время и присылает смету.',
            how_order_3_title: 'Привозим и обслуживаем',
            how_order_3_desc: 'Готовим на собственной кухне и привозим в оговорённое время. Для кейтеринга — сервируем и убираем после.',
            // Акции
            promo_page_title: 'Акции и скидки TopChef на доставку обедов',
            promo_card_4: 'Обед в подарок<br>при заказе от 30 порций',
            promo_desc_4: 'Для больших коллективов',
            // Политика и согласие
            privacy_title: 'Политика конфиденциальности',
            agreement_title: 'Согласие на обработку персональных данных',
            // 404
            error_title: 'Упс! Страница не найдена',
            error_desc: 'Возможно, она была удалена или вы ошиблись в адресе.',
            error_back: 'Вернуться на главную'
        },
        en: {
            // Общие
            logo_text: 'Complex Meal <br>Delivery',
            address: 'Krasnodar, 26 Cherkasskaya St.',
            schedule: 'Open daily, including holidays',
            callback_btn: 'Call back',
            nav_home: 'Home',
            nav_promo: 'Promotions',
            nav_menu: 'Menu',
            nav_services: 'Services',
            nav_jobs: 'Jobs',
            breadcrumbs_home: 'Home',
            footer_privacy: 'Privacy Policy',
            footer_agreement: 'Personal Data Processing Consent',
            footer_copyright: 'TopChef LLC, 2022–2026',
            contact_form_title: 'Call back',
            placeholder_name: 'Please introduce yourself',
            placeholder_phone: '+7 (___) ___-__-__',
            contact_call_title: 'Call us',
            contact_write_title: 'Write to us',
            // Главная
            hero_subtitle: 'Daily',
            hero_title: 'Delicious Lunch Delivery',
            hero_price: 'Free delivery from 5 portions',
            hero_list_1: 'Complex lunches from 250 RUB',
            hero_list_2: 'First courses from 60 RUB',
            hero_list_3: 'Salads from 55 RUB',
            hero_list_4: 'Main courses from 150 RUB',
            hero_btn: 'Menu',
            promo_title: 'Promotions',
            promo_link: 'Learn more',
            promo_card_1: '10% Discount<br>on your Birthday',
            promo_card_2: '10% Discount<br>on Pickup',
            promo_card_3: 'Cumulative discount<br>for regular customers',
            promo_desc_1: 'Celebrate with TopChef',
            promo_desc_2: 'Pick up and save more!',
            promo_desc_3: 'We are glad to see everyone!',
            menu_title: 'Menu for everyone',
            menu_link: 'View full menu',
            menu_standart: 'Standard',
            menu_business: 'Business',
            menu_premium: 'Premium',
            menu_standart_1: 'Classic packaging',
            menu_standart_2: 'Weight 680 g',
            menu_standart_3: 'Free delivery from 10 portions',
            menu_business_1: 'Elite packaging',
            menu_business_2: 'Weight 750 g',
            menu_business_3: 'Free delivery from 7 portions',
            menu_premium_1: 'Elite packaging',
            menu_premium_2: 'Weight 900 g',
            menu_premium_3: 'Fresh pastries',
            menu_premium_4: 'Free delivery from 5 portions',
            menu_choose: 'Choose',
            price_250: '250 RUB',
            price_350: '350 RUB',
            price_450: '450 RUB',
            offer_title: 'We offer',
            offer_link: 'View all services',
            offer_who_title: 'Who it suits',
            offer_btn: 'Order',
            offer_btn_2: 'Calculate catering',
            trust_title: 'Why choose us',
            trust_1_title: 'Own delivery',
            trust_1_desc: 'We have our own courier staff, so delivery is free: Standard from 10, Business from 7, Premium from 5 portions',
            trust_2_title: 'Unique packaging',
            trust_2_desc: 'To preserve the original taste and warmth of all our products, we use unique packaging.',
            trust_3_title: 'Thoughtful menu',
            trust_3_desc: 'We carefully monitor the recipe of each of our dishes so that they are not only tasty and healthy',
            trust_4_title: 'Verified products',
            trust_4_desc: 'We buy not only from farmers but also from trusted suppliers such as Metro C&C, Megafood, Miratorg, etc.',
            how_title: 'How it works',
            how_1_title: 'Choose a menu',
            how_1_desc: 'Choose Standard, Business or Premium.',
            how_2_title: 'Agree on delivery',
            how_2_desc: 'We will deliver your lunch from 9:00 to 20:00 by pre-order',
            how_3_title: 'Enjoy your lunch',
            how_3_desc: 'Your lunch is ready and delivered on time. Bon appetit!',
            contact_title: 'Want to contact us?',
            jobs_title: 'Jobs',
            jobs_link: 'View all',
            jobs_1_title: 'Cooks',
            jobs_1_desc: 'To deliver delicious meals, they first need to be prepared. That\'s why we are looking for cooks to join our team and create truly great lunches. Let\'s create together!',
            jobs_2_title: 'Couriers',
            jobs_2_desc: 'To deliver these meals, we need no less important people — couriers. We invite fast and attentive people to join our team so that our meals always stay fresh and hot.',
            jobs_3_title: 'Administrators',
            jobs_3_desc: 'Meals are delivered constantly, and for this we need someone who will control the handover. We are waiting for you in our team of responsible people to make our clients happy.',
            jobs_4_title: 'Assistant Cook',
            jobs_4_desc: 'Irreplaceable helpers — without them work would constantly stop. We are waiting for you in our team to bring the best recipes to life. All you need is the desire to work.',
            // Услуги
            services_hero_title: 'Meal Delivery, Catering and Buffets in Krasnodar',
            services_hero_desc: 'Complex meal delivery, catering for organizations and events. We work in Krasnodar and the region, order online in 2 minutes.',
            services_hero_btn: 'Place an order',
            services_hero_call: 'Call',
            catering_title: 'Catering and buffets',
            catering_intro: 'We cook and deliver food for weddings, corporate events, birthdays, openings and city festivals. We work for 20 to 500 people — on-site: we bring, serve and clean up.',
            how_order_title: 'How to place an order',
            how_order_1_title: 'Submit a request',
            how_order_1_desc: 'Fill out the form below — choose the service type, date, number of portions and leave your contact. Or call us.',
            how_order_2_title: 'We agree on the details',
            how_order_2_desc: 'A manager contacts you within one business day, clarifies the menu, address, time and sends an estimate.',
            how_order_3_title: 'We deliver and serve',
            how_order_3_desc: 'We cook in our own kitchen and deliver at the agreed time. For catering — we serve and clean up afterwards.',
            // Акции
            promo_page_title: 'TopChef promotions and discounts on lunch delivery',
            promo_card_4: 'Free lunch<br>with orders from 30 portions',
            promo_desc_4: 'For large teams',
            // Политика и согласие
            privacy_title: 'Privacy Policy',
            agreement_title: 'Personal Data Processing Consent',
            // 404
            error_title: 'Oops! Page not found',
            error_desc: 'It may have been deleted or you made a mistake in the address.',
            error_back: 'Return to home'
        }
    };

    function translatePage(lang) {
        const dictionary = translations[lang];
        if (!dictionary) return;

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            const key = el.getAttribute('data-i18n');
            if (dictionary[key]) {
                el.innerHTML = dictionary[key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dictionary[key]) {
                el.setAttribute('placeholder', dictionary[key]);
            }
        });

        document.documentElement.lang = lang;
        localStorage.setItem('site_lang', lang);
    }

    document.querySelectorAll('.lang-switch').forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const currentLang = document.documentElement.lang || 'ru';
            const newLang = currentLang === 'ru' ? 'en' : 'ru';
            translatePage(newLang);
        });
    });

    const savedLang = localStorage.getItem('site_lang');
    if (savedLang && savedLang !== (document.documentElement.lang || 'ru')) {
        translatePage(savedLang);
    }
})();