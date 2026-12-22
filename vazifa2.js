/*1. k va n butun sonlari berilgan (n > 0). k sonini n marta chiqaruvchi programma tuzilsin.
*/let k=20;
let n=10;
for(let i=1;i<=n;i++){
    console.log(k);
}/*For2. Bir kg konfetning narxi berilgan (haqiqiy son). 0.1, 0.2, …, 0.9, 1 kg konfetni narxini chiqaruvchi programma tuzilsin.

*/{
    let kofet=40000;
  
   

    for (let i = 1; i <= 10; i++) {
        let kg = i / 10;
        console.log(`${kg} kg = ${kofet * kg} so'm`);
    }
}
  
/*For3. a va b butun sonlari berilgan (a < b). a va b sonlari orasidagi barcha butun sonlarni (a va b ni ham) chiqaruvchi va chiqarilgan sonlar sonini chiqaruvchi programma tuzilsin. (a va b xam chiqarilsin).
*/
{
    let a=10;
let b=22;
for(let i=a;i<=b;i++){
    console.log(i);
}
}/*6. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun sonlar ko'paytmasini chiqaruvchi programma tuzilsin.*/
{
    let a=15;
    let b=20;
    let kopaytiruv=1;
    for(let i=a;i<=b;i++)
    {kopaytiruv*=i}
    console.log(`${kopaytiruv}`);
}/*7. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun sonlar kvadratlarining yig'indisini chiqaruvchi programma tuzilsin.
*/
{
let a=25;
let b=11;
for(let i=a;i<=b;i++){
    console.log(`${i} kvadrati = ${i * i}`);
}
}/*n butun soni berilgan (n > 0). Quyidagi yig'indini hisoblovchi programma tuzilsin. S=1+1/2+1/3+...+1/n bunda nima deyilgan*/
{
    let n = 4;
    let S = 0;

    for (let i = 1; i <= n; i++) {
        S += 1 / i;
    }

    console.log(`S = ${S}`);
}/*10. A va B butun soni berilgan (A < B). A va B sonlari orasidagi barcha butun 
sonlarni chiqaruvchi programma tuzilsin. Bunda har bir son o'zining qiymaticha chiqarilsin. Ya'ni 3 soni 3 marta chiqariladi.*/

{
    let a=8;
    let b=16;
    for(let i=a;i<=b;i++){
        for(let k=1;k<=i;k++){
            console.log(i);
        }
        
    }
}


