let isLoggedIn = true;
let isAdmin = false;
let isPremiumUser = true;

if (isLoggedIn && (isAdmin || isPremiumUser)) {
    console.log("Access Granted");
} else {
    console.log("Access Denied");
}