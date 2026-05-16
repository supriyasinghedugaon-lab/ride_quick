// const jwt = require("jsonwebtoken");

// const AuthMiddleWare = async (req, res, next) => {

//     try {

//         const authHeader =
//         req.header("Authorization");

//         if (!authHeader) {

//             return res.status(401).json({

//                 success: false,
//                 message: "No Token Provided"

//             });

//         }

//         const token =
//         authHeader.split(" ")[1];

//         const verified = jwt.verify(
//             token,
//             process.env.JWT_SECRET
//         );

//         req.user = verified;

//         next();

//     } catch (error) {

//         console.log(error);

//         return res.status(401).json({

//             success: false,
//             message: "Invalid Token"

//         });

//     }

// };

// module.exports = AuthMiddleWare;


const jwt = require("jsonwebtoken");


// ================= AUTH MIDDLEWARE =================

const AuthMiddleWare = async (req, res, next) => {

    try {

        // ================= GET AUTH HEADER =================

        const authHeader =
        req.header("Authorization");


        // ================= CHECK HEADER =================

        if (!authHeader) {

            return res.status(401).json({

                success: false,
                message: "No Token Provided"

            });

        }


        // ================= GET TOKEN =================

        const token =
        authHeader.split(" ")[1];


        // ================= CHECK TOKEN =================

        if (!token) {

            return res.status(401).json({

                success: false,
                message: "Invalid Token"

            });

        }


        // ================= VERIFY TOKEN =================

        const verified = jwt.verify(

            token,
            process.env.JWT_SECRET

        );


        // ================= SAVE USER DATA =================

        req.user = {

            id: verified.id,
            email: verified.email

        };


        // ================= NEXT =================

        next();

    } catch (error) {

        console.log(error);


        return res.status(401).json({

            success: false,
            message: "Invalid Token"

        });

    }

};


module.exports = AuthMiddleWare;