// // Test Case 1
// let num1 = 9; // "009"

// // Test Case 2
// let num2 = 20; // "020"

// // Test Case 3
// let num3 = 110; // "110"


// if (num1 < 10) {
//     document.write(`00${num1}`);
// };

// document.write("<br/>");

// if (num2 >10 && num2 <100) {
//     document.write(`0${num2}`)
// };

// document.write("<br/>");


// if (num3 >= 100) {
//     document.write(num3);
// }


/*

لديك ثلاث متغيرات والمطلوب فحص الشروط التالية وإظهار الرسالة بنفس شكل ال Output في المثال
السطر الأول إذا كانت قيمة المتغير الأول هي نفس قيمة المتغير الثاني
السطر الثاني إذا كانت قيمة المتغير الأول هي نفس قيمة المتغير الثاني ولكن النوع مختلف
السطر الثالث إذا كانت قيمة المتغير الأول ليست نفس قيمة المتغير الثالث وليست ايضا نفس النوع
السطر الرابع إذا كانت قيمة المتغير الثاني لا تساوي المتغير الثالث ولكنهم نفس النوع
يجب فحص نوع البيانات والقيمة بنفسك لأن البيانات يمكن ان يتغير نوعها وقيمتها


*/

let num1 = 9;
let str = "9";
let str2 = "20";

if (num1 == str) {
    document.write("{num1} Is The Same Value As {str}");
};

document.write("<br/>");
if (num1 == str && num1 !== str) {
    document.write("{num1} Is The Same Value As {str} But Not The Same Type");
}
// Output
// "{num1} Is The Same Value As {str}"
// "{num1} Is The Same Value As {str} But Not The Same Type"
// "{num1} Is Not The Same Value Or The Same Type As {str2}"
// "{str} Is The Same Type As {str2} But Not The Same Value"