// 01. 공통 변수와 요소 선택
// HTML 요소를 선택하는 함수
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const price = (value) => Number(value).toLocaleString('ko-KR') + '원';
const cards = $$('.product-card');
let selected = null;
let cart = [];
let banner = 0;
let page = 0;
let pages = 1;
let toastTimer;
const panels = ['detail', 'cart', 'menu', 'search', 'contact', 'campaign'];

