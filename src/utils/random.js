export function strAndNumRandom() {
   const char_set = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
   let random_string = '';
   for (let i = 0; i < 16; i++) {
       random_string += char_set.charAt(Math.floor(Math.random() * char_set.length));
   }
   return random_string;
}