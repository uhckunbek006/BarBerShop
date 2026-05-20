export const dictionaries = {
  ru: {
    nav: {
      services: 'Услуги',
      masters: 'Мастера',
      gallery: 'Галерея',
      contacts: 'Контакты'
    },
    hero: {
      title: 'Премиальный барбершоп',
      subtitle: 'Ваш идеальный стиль начинается здесь. Доверьтесь профессионалам.',
      bookNow: 'Записаться онлайн'
    },
    services: {
      title: 'Наши Услуги'
    },
    masters: {
      title: 'Наши Мастера'
    },
    gallery: {
      title: 'Галерея'
    },
    booking: {
      title: 'Онлайн запись',
      selectService: 'Выберите услугу',
      selectMaster: 'Выберите мастера',
      selectDate: 'Выберите дату и время',
      confirm: 'Подтвердить запись',
      success: 'Запись успешно создана!'
    },
    auth: {
      login: 'Войти',
      register: 'Регистрация',
      logout: 'Выйти'
    }
  },
  en: {
    nav: {
      services: 'Services',
      masters: 'Barbers',
      gallery: 'Gallery',
      contacts: 'Contacts'
    },
    hero: {
      title: 'Premium Barbershop',
      subtitle: 'Your perfect style starts here. Trust the professionals.',
      bookNow: 'Book Online'
    },
    services: {
      title: 'Our Services'
    },
    masters: {
      title: 'Our Barbers'
    },
    gallery: {
      title: 'Gallery'
    },
    booking: {
      title: 'Online Booking',
      selectService: 'Select Service',
      selectMaster: 'Select Barber',
      selectDate: 'Select Date & Time',
      confirm: 'Confirm Booking',
      success: 'Booking successfully created!'
    },
    auth: {
      login: 'Login',
      register: 'Register',
      logout: 'Logout'
    }
  },
  kg: {
    nav: {
      services: 'Кызматтар',
      masters: 'Усталар',
      gallery: 'Галерея',
      contacts: 'Байланыш'
    },
    hero: {
      title: 'Премиум чач тарач',
      subtitle: 'Сиздин идеалдуу стилиңиз ушул жерден башталат. Кесипкөйлөргө ишениңиз.',
      bookNow: 'Жазылуу'
    },
    services: {
      title: 'Биздин кызматтар'
    },
    masters: {
      title: 'Биздин усталар'
    },
    gallery: {
      title: 'Галерея'
    },
    booking: {
      title: 'Онлайн жазылуу',
      selectService: 'Кызматты тандаңыз',
      selectMaster: 'Устаны тандаңыз',
      selectDate: 'Күн жана убакытты тандаңыз',
      confirm: 'Жазылууну ырастоо',
      success: 'Жазылуу ийгиликтүү түзүлдү!'
    },
    auth: {
      login: 'Кирүү',
      register: 'Каттоо',
      logout: 'Чыгуу'
    }
  }
};

export type Language = keyof typeof dictionaries;
export type Dictionary = typeof dictionaries.ru;
