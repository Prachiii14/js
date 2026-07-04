let admin = true;
let manager = false;
manager = false;
admin = false;
if (admin || manager) {
    console.log("access granted");
} else {
    console.log("access denied");
}