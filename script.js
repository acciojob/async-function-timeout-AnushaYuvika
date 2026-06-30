//your JS code here. If required.
// const btn = document.querySelector("#btn");
// const output = document.querySelector("#output");

// function wait(delay) {
//   return new Promise((resolve) => {
//     setTimeout(resolve, delay);
//   });
// }
 
// btn.addEventListener("click", async () => {
//   const text = document.querySelector("#text").value;
//   const delay = Number(document.querySelector("#delay").value);

//   await wait(delay);

//   output.textContent = text;
// });

// const btn = document.querySelector("#btn");
// const output = document.querySelector("#output");

// function wait(delay) {
// 	new Promise((resolve) => {
// 		setTimeout(resolve, delay);
// 	});
// }

// btn.addEventListener("click", async() => {
// 	const text = document.querySelector("#text").value;
// 	const delay = Number(document.querySelector("#delay").value);

// 	await wait(delay);
// 	output.textContent = text;
// });

const output = document.querySelector("#output");
const btn = document.querySelector("#btn");

function wait(delay) {
	return new Promise((resolve) => {
		setTimeout(resolve, delay);
	});
}

btn.addEventListener("click", async() => {
	const text = document.querySelector("#text").value;
	const delay = Number(document.querySelector("#delay").value);

	await wait(delay);
	output.textContent = text;
});

