Promise.resolve().then(() => console.log("promise"));
process.nextTick(() => console.log("nextTick"));


function test() {
    console.log("test",a);
    return 1;
}
const a = "dd";
test();

let cart = (val) => {
    return new Promise((resolve, reject, val) => {
    if (val) {
        resolve("success");
    } else {
        reject("error");
    }       
})};


cart(true).then((res) => console.log(res)).catch((err) => console.log(err));