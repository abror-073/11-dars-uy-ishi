/*f1. Butun son berilgan. Agar berilgan son musbat bo`lsa, 1 ga oshiring, aks holda 2 ga kamaytiring.
 Hosil bo`lgan sonni ekranga chiqaruvchi programma tuzilsin.*/
  let son=10;

 if(son>0){
       son=son+1;
           
 }else{
       son=son-2;
    
} console.log(son);

/*f2. Uchta butun son berilgan. Shu sonlar orasidan nechta musbat va manfiy son borligini aniqlovchi
 programma tuzilsin.*/
{
 let a=0;
 let b=0;
 let c=0;
 
 let musbat=0;
 let manfiy=0;
 
 if(a>=0){
     musbat++;
  }else if(a<0){
    manfiy++;
  }else if(b>=0){
     musbat++;
  }else if(b<0){
    manfiy++;
  }else if(c>=0){
     musbat++;
  }else if(c<0){
    manfiy++;
  } 
  console.log(`${musbat}  ta musbat`);
  console.log(`${manfiy}  ta manfiy`);
}
/*3. Uchta son berilgan. Shu sonlarni avval kichigini keyin kattasini ekranga chiqaruvchi
 programma tuzilsin.*/

{
let a=10;
let b=3;
let c=8;
let katta=a;
let kichik=a;


if(katta<b){
    katta=b;
} if(katta<c){
   katta=c;
   
} if(kichik>b){
    kichik=b;
}if(kichik>c){
    kichik=c;
}
console.log(` kattasi ${katta}`)
console.log(` kichik ${kichik}`)
}/*4. Ikkita butun son berilgan. Shu sonlarning kattasini aniqlovchi programma tuzilsin.*/
{let a=110;
let b=100;

if(a>b){
    console.log(`1 chi son katta:${a}`);
}else {
    console.log(`2 chi son katta:${b}`);
}

}/*5. Ikkita butun son berilgan. Shu sonlarning kichigini tartib raqamini aniqlovchi programma tuzilsin.
*/
{
    let a=25;
    let b=23;
    if(a<b){
        console.log(1);
    }else if(a>b){
        console.log(2);
    }else{
        console.log(`Sonlar teng`)
    }
}/*if6. Ikkita butun son berilgan. Shu sonlarning avval kattasini keyin kichigini ekranga chiqaruvchi programma tuzilsin.*/
{
    let a=15;
    let b=30;
   if(a>b){
    console.log(`${a} kattasi`);
    console.log(`${b} kichigi`);
   }else if(a<b){
    console.log(`${b} kattasi`);
    console.log(`${a} kichigi`);
   }else {
    console.log(`Sonlar teng`);
   }
}/*7. A va B haqiqiy sonlari beringan. Shu sonlarni shunday o'zgartirish kerakki, A son kichik B son katta bo`lsin.
 A va B ning qiymati ekranga chiqarilsin.*/
 {let a=20;
 let b=13;
 let c=a;
 a=b;
 b=c;
 console.log(`a=${a}`);
 console.log(`b=${b}`);
}/*8. A va B butun sonlari berilgan. Agar o`zgaruvchilar o`zaro teng bo`lmasa, A va B o`zgaruvchilari ularning yig'indisini o`zlashtirsin.
 Agar teng bo`lsa, 0 ni o`zlashtirsin. A va B ning qiymati ekranga chiqarilsin.*/
 {
    let a=150;
    let b=30;
    if(a!==b){
        console.log(a+b)

    }else{
       a=0;
       b=0;
        }console.log(`a=${a}`);
    console.log(`b=${b}`);
 }/*9. A va B butun sonlari berilgan. Agar o`zgaruvchilar o`zaro teng bo`lmasa, A va B bu sonlarning kattasini 
 o`zlashtirsin. Agar teng bo`lsa, 0 ni o`zlashtirsin. A va B ning qiymati ekranga chiqarilsin.*/
 {
    let a=15;
    let b=17;
    if(a!==b){
        if(a>b){
            console.log(`${a} kattasi`);
        }if(a<b){
            console.log(`${b} kattasi`);
        }
    }else{ 
        a=0;
        b=0;
        
    }console.log(`a=${a}`);
    console.log(`b=${b}`);
 }
/*10. Uchta son berilgan. Shu sonlarni kichigini aniqlovchi programma tuzilsin.*/
{
    
    let a = 15;
    let b = 10;
    let c = 23;

    let kichik = a;

     if (b < kichik) {
        kichik = b;
     }
     if (c < kichik) {
        kichik = c;
     }

    console.log(`Eng kichik son: ${kichik}`);

}/*11. Uchta son berilgan. Shu sonlarni o`ratachasi (ya'ni katta va kichik sonlar orasidagi son) ni aniqlovchi programma tuzilsin.*/
{
    let a=24;
    let b=12;
    let c=11;
    let orta;
    if ((a >= b && a <= c) || (a <= b && a >= c)) {
    orta = a;
  } else if ((b >= a && b <= c) || (b <= a && b >= c)) {
    orta = b;
  } else {
    orta = c;
  
  }
  console.log(`O'rtacha son: ${orta}`); 
 
}/*12. Uchta son berilgan. Shu sonlarning yig'indisi eng katta 
bo'ladigan ikkitasini ekranga chiqaruvchi programma tuzilsin.*/
{
    let a=28;
    let b=22;
    let c=11;
     if (a <= b && a <= c) {
        console.log(`${b} va ${c}`);
    } else if (b <= a && b <= c) {
        console.log(`${a} va ${c}`);
    } else {
        console.log(`${a} va ${b}`);
    }
}
/*15. To`rtta butun son berilgan. Shu sonlarni uchtasi o`zaro teng, qolgan bittasini tartib raqami aniqlansin.*/

{
    let a = 5;
    let b = 5;
    let c = 8;
    let d = 5;

    if (a == b && b == c) {
        console.log(4);
    } else if (a == b && b == d) {
        console.log(3);
    } else if (a == c && c == d) {
        console.log(2);
    } else {
        console.log(1);
    }
}












