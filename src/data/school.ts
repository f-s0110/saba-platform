import type { AccreditationDoc, ErasmusDestination, GallerySlide, Pillar } from '@/types';

/** Hero photo carousel (shown on the home page). */
export const GALLERY_SLIDES: GallerySlide[] = [
    {
        image: 'https://saba.edu.mk/wp-content/uploads/2023/05/saba-slider-1.jpg',
        badge: 'Учиме низ пракса',
        quote: 'Моментот „Аха, сега знам!“ на секој час.',
        sub: 'Модерни училници и менторски пристап во Скопје, Штип и Битола'
    },
    {
        image: 'https://saba.edu.mk/wp-content/uploads/2023/05/saba-slider-2.jpg',
        badge: 'ИТ и Дигитални вештини',
        quote: 'Програмирање, веб развој и реални технолошки проекти.',
        sub: 'Подготовка за најбараните професии на иднината'
    },
    {
        image: 'https://saba.edu.mk/wp-content/uploads/2023/05/saba-slider-3.jpg',
        badge: 'Erasmus+ Пракса во Европа',
        quote: 'Меѓународно искуство во Германија, Шведска и Португалија.',
        sub: 'Стекни практични вештини во европски компании уште во средно'
    },
    {
        image: 'https://saba.edu.mk/wp-content/uploads/2023/03/saba-nastava-1.jpg',
        badge: 'Индивидуален пристап',
        quote: 'Мали паралелки до 15 ученици за максимална посветеност.',
        sub: 'Секој ученик добива внимание, поддршка и насока'
    },
    {
        image: 'https://saba.edu.mk/wp-content/uploads/2023/03/saba-proekti-2.jpg',
        badge: 'Тимска работа и креативност',
        quote: 'Од идеја до презентација пред реални бизнис ментори.',
        sub: 'Развој на претприемачки дух, јавен настап и лидерство'
    },
    {
        image: 'https://saba.edu.mk/wp-content/uploads/2023/03/saba-maturanti.jpg',
        badge: 'Успешни генерации',
        quote: 'Акредитирана диплома признаена во Македонија и светот.',
        sub: 'Сигурен чекор кон врвни факултети и кариера'
    },
    {
        image: 'https://saba.edu.mk/wp-content/uploads/2023/03/saba-aktivnosti.jpg',
        badge: 'Училишен живот и настани',
        quote: 'Работилници, натпревари, хакатони и дружење.',
        sub: 'Средина во која учениците со задоволство доаѓаат секој ден'
    },
    {
        image: 'https://saba.edu.mk/wp-content/uploads/2023/03/saba-praksa.jpg',
        badge: 'Реална пракса во компании',
        quote: 'Поврзување со водечки македонски и странски фирми.',
        sub: 'Прво работно искуство уште пред завршување на средното образование'
    }
];

/** Official accreditation documents; PDFs are served from /public/accreditations. */
export const ACCREDITATION_DOCUMENTS: AccreditationDoc[] = [
    {
        id: 'e-commerce',
        qualification: 'Техничар за е-трговија и дигитален маркетинг',
        sector: 'Сектор економија, право и трговија',
        docNumber: 'Бр. 13-406/14',
        date: '21.05.2026',
        docUrl: '/accreditations/e-trgovija-digitalen-marketing.pdf'
    },
    {
        id: 'computer-automation',
        qualification: 'Електротехничар за компјутерска техника и автоматика',
        sector: 'Сектор електротехника и информатички технологии',
        docNumber: 'Бр. 15-4066/9',
        date: '21.05.2026',
        docUrl: '/accreditations/elektrotehnicar-kompjuterska-tehnika-avtomatika.pdf'
    },
    {
        id: 'legal-technician',
        qualification: 'Правен техничар',
        sector: 'Сектор економија, право и трговија',
        docNumber: 'Бр. 15-4069/4',
        date: '21.05.2026',
        docUrl: '/accreditations/praven-tehnicar.pdf'
    }
];

/** "Why parents and students choose SABA" pillars. */
export const PILLARS: Pillar[] = [
  {
    icon: 'book',
    title: 'Практична настава наместо теорија',
    desc: 'Секој предмет е поврзан со реални студии на случај, дигитални алатки и проектни задачи со ментори од стопанството.'
  },
  {
    icon: 'users',
    title: 'Мали групи до 15 ученици',
    desc: 'Професорите го познаваат потенцијалот на секое дете, го поттикнуваат критичкото мислење и обезбедуваат постојана поддршка.'
  },
  {
    icon: 'globe',
    title: 'Платени Erasmus+ пракси во Европа',
    desc: 'Учениците патуваат на 2-неделни стручни обуки во Дрезден (Германија), Шведска, Болоња (Италија) и Португалија со покриени трошоци.'
  },
  {
    icon: 'trophy',
    title: 'Реални ученички достигнувања',
    desc: 'Награди на национални натпревари по информатика, дебатни турнири, младинско претприемништво и меѓународни саеми.'
  }
];

/** Static Erasmus+ highlight shown in the school-info section (full projects live in Supabase). */
export const ERASMUS_DESTINATIONS: ErasmusDestination[] = [
  { city: 'Дрезден, Германија', focus: 'IT лаборатории и индустриска автоматизација' },
  { city: 'Стокхолм / Малме, Шведска', focus: 'Дигитален бизнис, одржливост и иновации' },
  { city: 'Болоња, Италија', focus: 'Европско право, култура и администрација' },
  { city: 'Брага / Лисабон, Португалија', focus: 'Меѓународен туризам и хотелски менаџмент' }
];
