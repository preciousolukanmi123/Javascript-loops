// assignment

for(let i=99; i>=1; i--) {
    console.log(i);
    show.innerHTML += `<p>${i} bottles of beer on the wall, ${i} bottles of beer.</p><p>Take one down and pass it around, ${i-1} bottles of beer on the wall.<br><br></p>`
    sho.innerHTML = `<p>No more bottles of beer on the wall, no more bottles of beer.</p>
   <p>Go to the store and buy some more, 99 bottles of beer on the wall.</p>`
}

// for(let i=6; i<=50; i++) {
//     console.log(i);
// }
// for(let i=1; i<=100; i++) {
//     if(i%2==0) {
//        show.innerHTML += `<p style="color:blue;"> ${i} is an even number </p>`;
//     } else {
//         show.innerHTML += `<p style="color:red;"> ${i} is an odd number </p>`
//     }
// }

// Unary operators
// let num = 2
// num++
// show.innerHTML = num

// binary operators
// let num = 2+2
// show.innerHTML = num

// tenary operators
// function onBut() {
// let age = (userInput.value)
// let canVote = age >=18 ? 'can vote' : 'cannot vote'
// show.innerHTML = canVote
// } 



// for(i = 1; i <= 50; i++) {
//     let numType = i % 2 == 0 ? `<p style="color: red">${i} is an even number</p>` : `<p style = "color: blue">${i} is an odd number</p>`
//     show.innerHTML += numType
// }