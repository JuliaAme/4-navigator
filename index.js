/*
addressLat - адрес назначения lat (например: 10)
addressLong - адрес назначения long
positionLat - текущее положение пользователя lat
positionLong - текущее положение пользователя long
*/
const addressLat = 40;
const addressLong = 20;
const positionLat = 10;
const positionLong = 12;
const d = ((addressLat - positionLat) ** 2 + (addressLong - positionLong) ** 2) ** (1 / 2);
console.log(d);
