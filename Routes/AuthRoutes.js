// const express = require("express");

// const router = express.Router();

// const {
//     signup,
//     login
// } = require("../controller/authController");

// const AuthMiddleWare =
// require("../middleware/AuthMiddleWare");

// const db = require("../config/db");


// // ================= PUBLIC ROUTES =================

// router.post("/signup", signup);

// router.post("/login", login);


// // ================= GET PROFILE =================

// router.get(
//     "/profile",
//     AuthMiddleWare,
//     (req, res) => {

//         const userId = req.user.id;

//         const query =
//         "SELECT id, name, email, phone FROM users WHERE id = ?";

//         db.query(query, [userId], (err, result) => {

//             if (err) {

//                 return res.status(500).json({

//                     success: false,
//                     message: "Database Error"

//                 });

//             }

//             if (result.length === 0) {

//                 return res.status(404).json({

//                     success: false,
//                     message: "User Not Found"

//                 });

//             }

//             return res.status(200).json({

//                 success: true,
//                 message: "Profile Get Success",
//                 data: result[0]

//             });

//         });

//     }
// );

// module.exports = router;


const express = require("express");

const router = express.Router();

const {

    signup,
    login,
    sendOtp,
    verifyOtp,
    getProfile,
    updateProfile,
    resetPassword

} = require("../controller/authController");

const AuthMiddleWare =
require("../middleware/AuthMiddleWare");


// ================= AUTH =================

router.post("/signup", signup);

router.post("/login", login);


// ================= OTP =================

router.post("/send-otp", sendOtp);

router.post("/verify-otp", verifyOtp);


// ================= PROFILE =================

router.get(

    "/profile",

    AuthMiddleWare,

    getProfile

);


router.put(

    "/update-profile",

    AuthMiddleWare,

    updateProfile

);


// ================= RESET cPASSWORD =================

router.post(

    "/reset-password",

    resetPassword

);


module.exports = router;