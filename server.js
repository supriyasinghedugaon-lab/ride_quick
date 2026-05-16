// const express = require("express");

// const cors = require("cors");

// require("dotenv").config();


// // ================= DATABASE CONNECTION =================

// require("./config/db");


// // ================= APP =================

// const app = express();


// // ================= MIDDLEWARE =================

// app.use(cors());

// app.use(express.json());

// app.use(express.urlencoded({ extended: true }));


// // ================= ROUTES =================

// const AuthRoutes = require("./Routes/AuthRoutes");

// app.use("/api/auth", AuthRoutes);


// // ================= TEST ROUTE =================

// app.get("/", (req, res) => {

//     res.send("QuickRide Auth API Running");

// });


// // ================= SERVER =================

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {

//     console.log(`Server Running On ${PORT}`);

// });


const express = require("express");

const cors = require("cors");

require("dotenv").config();


// ================= DATABASE CONNECTION =================

require("./config/db");


// ================= APP =================

const app = express();


// ================= MIDDLEWARE =================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));


// ================= ROUTES =================

const AuthRoutes =
require("./Routes/AuthRoutes");

app.use("/api/auth", AuthRoutes);


// ================= TEST ROUTE =================

app.get("/", (req, res) => {

    res.status(200).json({

        success: true,
        message: "QuickRide Auth API Running"

    });

});


// ================= PROFILE TEST =================

app.get("/test", (req, res) => {

    res.status(200).json({

        success: true,
        message: "Server Working Fine"

    });

});


// ================= 404 ROUTE =================

app.use((req, res) => {

    res.status(404).json({

        success: false,
        message: "Route Not Found"

    });

});


// ================= SERVER =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server Running On ${PORT}`);

});