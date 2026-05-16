// const db = require("../config/db");

// const bcrypt = require("bcryptjs");

// const jwt = require("jsonwebtoken");


// // ================= SIGNUP =================

// const signup = async (req, res) => {

//     try {

//         const {

//             name,

//             email,

//             phone,

//             password

//         } = req.body;


//         // ================= REQUIRED FIELDS =================

//         if (

//             !name ||

//             !email ||

//             !phone ||

//             !password

//         ) {

//             return res.status(400).json({

//                 success: false,

//                 message: "Please Fill All Fields"

//             });

//         }


//         // ================= CHECK EMAIL =================

//         const checkEmailQuery =
//         "SELECT * FROM users WHERE email = ?";


//         db.query(

//             checkEmailQuery,

//             [email],

//             async (err, result) => {

//                 if (err) {

//                     return res.status(500).json({

//                         success: false,

//                         message: "Database Error"

//                     });

//                 }


//                 // ================= EMAIL EXISTS =================

//                 if (result.length > 0) {

//                     return res.status(400).json({

//                         success: false,

//                         message:
//                         "Email Already Registered"

//                     });

//                 }


//                 // ================= HASH PASSWORD =================

//                 const hashedPassword =
//                 await bcrypt.hash(password, 10);


//                 // ================= INSERT USER =================

//                 const insertQuery =

//                 `INSERT INTO users
//                 (name, email, phone, password)
//                 VALUES (?, ?, ?, ?)`;


//                 db.query(

//                     insertQuery,

//                     [

//                         name,

//                         email,

//                         phone,

//                         hashedPassword

//                     ],

//                     (err, data) => {

//                         if (err) {

//                             return res.status(500).json({

//                                 success: false,

//                                 message: "Signup Failed"

//                             });

//                         }


//                         // ================= TOKEN =================

//                         const token = jwt.sign(

//                             {

//                                 email: email

//                             },

//                             process.env.JWT_SECRET,

//                             {

//                                 expiresIn: "7d"

//                             }

//                         );


//                         return res.status(201).json({

//                             success: true,

//                             message:
//                             "Signup Success",

//                             token: token

//                         });

//                     }

//                 );

//             }

//         );

//     } catch (error) {

//         return res.status(500).json({

//             success: false,

//             message: error.message

//         });

//     }

// };



// // ================= LOGIN =================

// const login = async (req, res) => {

//     try {

//         const {

//             email,

//             password

//         } = req.body;


//         // ================= REQUIRED FIELDS =================

//         if (

//             !email ||

//             !password

//         ) {

//             return res.status(400).json({

//                 success: false,

//                 message: "Please Fill All Fields"

//             });

//         }


//         // ================= CHECK USER =================

//         const query =
//         "SELECT * FROM users WHERE email = ?";


//         db.query(

//             query,

//             [email],

//             async (err, result) => {

//                 if (err) {

//                     return res.status(500).json({

//                         success: false,

//                         message: "Database Error"

//                     });

//                 }


//                 // ================= USER NOT FOUND =================

//                 if (result.length === 0) {

//                     return res.status(400).json({

//                         success: false,

//                         message:
//                         "Email Not Registered"

//                     });

//                 }


//                 const user = result[0];


//                 // ================= PASSWORD MATCH =================

//                 const isMatch =
//                 await bcrypt.compare(

//                     password,

//                     user.password

//                 );


//                 if (!isMatch) {

//                     return res.status(400).json({

//                         success: false,

//                         message:
//                         "Invalid Password"

//                     });

//                 }


//                 // ================= TOKEN =================

//                 const token = jwt.sign(

//                     {

//                         id: user.id,

//                         email: user.email

//                     },

//                     process.env.JWT_SECRET,

//                     {

//                         expiresIn: "7d"

//                     }

//                 );


//                 return res.status(200).json({

//                     success: true,

//                     message: "Login Success",

//                     token: token

//                 });

//             }

//         );

//     } catch (error) {

//         return res.status(500).json({

//             success: false,

//             message: error.message

//         });

//     }

// };


// module.exports = {

//     signup,

//     login

// };


const db = require("../config/db");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const transporter =
require("../config/mailer");


// ================= SIGNUP =================

const signup = async (req, res) => {

    try {

        const {

            name,
            email,
            phone,
            password

        } = req.body;


        if (

            !name ||
            !email ||
            !phone ||
            !password

        ) {

            return res.status(400).json({

                success: false,
                message: "Please Fill All Fields"

            });

        }


        const checkEmailQuery =
        "SELECT * FROM users WHERE email = ?";


        db.query(

            checkEmailQuery,

            [email],

            async (err, result) => {

                if (err) {

                    return res.status(500).json({

                        success: false,
                        message: "Database Error"

                    });

                }


                if (result.length > 0) {

                    return res.status(400).json({

                        success: false,
                        message: "Email Already Registered"

                    });

                }


                const hashedPassword =
                await bcrypt.hash(password, 10);


                const insertQuery =

                `INSERT INTO users
                (name, email, phone, password)
                VALUES (?, ?, ?, ?)`;


                db.query(

                    insertQuery,

                    [

                        name,
                        email,
                        phone,
                        hashedPassword

                    ],

                    (err, data) => {

                        if (err) {

                            return res.status(500).json({

                                success: false,
                                message: "Signup Failed"

                            });

                        }


                        const token = jwt.sign(

                            {

                                id: data.insertId,
                                email: email

                            },

                            process.env.JWT_SECRET,

                            {

                                expiresIn: "7d"

                            }

                        );


                        return res.status(201).json({

                            success: true,
                            message: "Signup Success",
                            token: token

                        });

                    }

                );

            }

        );

    } catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};



// ================= LOGIN =================

const login = async (req, res) => {

    try {

        const {

            email,
            password

        } = req.body;


        if (

            !email ||
            !password

        ) {

            return res.status(400).json({

                success: false,
                message: "Please Fill All Fields"

            });

        }


        const query =
        "SELECT * FROM users WHERE email = ?";


        db.query(

            query,

            [email],

            async (err, result) => {

                if (err) {

                    return res.status(500).json({

                        success: false,
                        message: "Database Error"

                    });

                }


                if (result.length === 0) {

                    return res.status(400).json({

                        success: false,
                        message: "Email Not Registered"

                    });

                }


                const user = result[0];


                const isMatch =
                await bcrypt.compare(

                    password,
                    user.password

                );


                if (!isMatch) {

                    return res.status(400).json({

                        success: false,
                        message: "Invalid Password"

                    });

                }


                const token = jwt.sign(

                    {

                        id: user.id,
                        email: user.email

                    },

                    process.env.JWT_SECRET,

                    {

                        expiresIn: "7d"

                    }

                );


                return res.status(200).json({

                    success: true,
                    message: "Login Success",
                    token: token

                });

            }

        );

    } catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};



// ================= SEND OTP =================

const sendOtp = async (req, res) => {

    try {

        const { email } = req.body;


        if (!email) {

            return res.status(400).json({

                success: false,
                message: "Email Required"

            });

        }


        const otp =
        Math.floor(1000 + Math.random() * 9000);


        const otpExpire =
        Date.now() + 5 * 60 * 1000;


        const query =

        `UPDATE users
        SET otp = ?, otp_expire = ?
        WHERE email = ?`;


        db.query(

            query,

            [otp, otpExpire, email],

            async (err, result) => {

                if (err) {

                    return res.status(500).json({

                        success: false,
                        message: "Database Error"

                    });

                }


                await transporter.sendMail({

                    from: process.env.EMAIL_USER,

                    to: email,

                    subject: "Your OTP Code",

                    text: `Your OTP is ${otp}`

                });


                return res.status(200).json({

                    success: true,
                    message: "OTP Sent Successfully"

                });

            }

        );

    } catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};



// ================= VERIFY OTP =================

const verifyOtp = (req, res) => {

    try {

        const {

            email,
            otp

        } = req.body;


        const query =
        "SELECT * FROM users WHERE email = ?";


        db.query(query, [email], (err, result) => {

            if (err) {

                return res.status(500).json({

                    success: false,
                    message: "Database Error"

                });

            }


            if (result.length === 0) {

                return res.status(404).json({

                    success: false,
                    message: "User Not Found"

                });

            }


            const user = result[0];


            if (user.otp != otp) {

                return res.status(400).json({

                    success: false,
                    message: "Invalid OTP"

                });

            }


            if (Date.now() > user.otp_expire) {

                return res.status(400).json({

                    success: false,
                    message: "OTP Expired"

                });

            }


            return res.status(200).json({

                success: true,
                message: "OTP Verified"

            });

        });

    } catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};



// ================= GET PROFILE =================

const getProfile = (req, res) => {

    try {

        const userId = req.user.id;

        const query =
        "SELECT id, name, email, phone FROM users WHERE id = ?";


        db.query(

            query,

            [userId],

            (err, result) => {

                if (err) {

                    return res.status(500).json({

                        success: false,
                        message: "Database Error"

                    });

                }


                return res.status(200).json({

                    success: true,
                    data: result[0]

                });

            }

        );

    } catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};



// ================= UPDATE PROFILE =================

const updateProfile = (req, res) => {

    try {

        const userId = req.user.id;

        const {

            name,
            email,
            phone

        } = req.body;


        const query =

        `UPDATE users
        SET name = ?, email = ?, phone = ?
        WHERE id = ?`;


        db.query(

            query,

            [

                name,
                email,
                phone,
                userId

            ],

            (err, result) => {

                if (err) {

                    return res.status(500).json({

                        success: false,
                        message: "Database Error"

                    });

                }


                return res.status(200).json({

                    success: true,
                    message: "Profile Updated Successfully"

                });

            }

        );

    } catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};



// ================= RESET PASSWORD =================

const resetPassword = async (req, res) => {

    try {

        const {

            email,
            password

        } = req.body;


        const hashedPassword =
        await bcrypt.hash(password, 10);


        const query =
        "UPDATE users SET password = ? WHERE email = ?";


        db.query(

            query,

            [hashedPassword, email],

            (err, result) => {

                if (err) {

                    return res.status(500).json({

                        success: false,
                        message: "Database Error"

                    });

                }


                return res.status(200).json({

                    success: true,
                    message: "Password Reset Successfully"

                });

            }

        );

    } catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};



module.exports = {

    signup,
    login,
    sendOtp,
    verifyOtp,
    getProfile,
    updateProfile,
    resetPassword

};