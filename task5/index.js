const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
const data = require("./db/db");
const User = require("./models/users");
const router = express.Router();
data.connect();

// Parse incoming JSON and HTML form request bodies before routes access req.body.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  return res.json({
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    address: {
      street: "Kulas Light",
      suite: "Apt. 556",
      city: "Gwenborough",
      zipcode: "92998-3874",
      geo: {
        lat: "-37.3159",
        lng: "81.1496",
      },
    },
    phone: "1-770-736-8031 x56442",
    website: "hildegard.org",
    company: {
      name: "Romaguera-Crona",
      catchPhrase: "Multi-layered client-server neural-net",
      bs: "harness real-time e-markets",
    },
  });
});
router.get("/userDetails", async (req, res) => {
  try {
    const details = await User.find({});
    return res.status(200).json({
      success: true,
      data: details,
    });
  } catch (e) {
    return res.status(404).json({
      success: false,
      message: "Error",
    });
  }
});
router.post("/createUser", async (req, res) => {
  try {
    const { email, name, age } = req.body;
    if (!email || !name || !age) {
      return res.status(400).json({
        success: false,
        message: "some data is missing",
      });
    }
    const insertData = await User.insertOne({
      email: email,
      name: name,
      age: age,
    });
    return res.status(201).json({
      success: true,
      message: "User is created",
    });
  } catch (e) {
    console.log("Error:", e);
    return res.status(404).json({
      success: false,
      message: e,
    });
  }
});

router.get("/getUser", async (req, res) => {
  try {
    const { id, name } = req.query;

    console.log("Name:", name);
    console.log("Id:", id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "we are not able to get the id",
      });
    }
    const getDetails = await User.findById(id);
    if (!getDetails) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).json({
      success: true,
      data: getDetails,
    });
  } catch (e) {
    return res.status(404).json({
      success: false,
      message: e.message,
    });
  }
});

router.get("/getUserOne/:id", async (req, res) => {
  try {
    const { id } = req.params;

    console.log("Name Dhoni:", id);
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "we are not able to get the id",
      });
    }
    const getDetails = await User.findById(id);
    if (!getDetails) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).json({
      success: true,
      data: getDetails,
    });
  } catch (e) {
    return res.status(404).json({
      success: false,
      message: e.message,
    });
  }
});
// Attach the router so its routes are available on the Express app.
app.use(router);

app.listen(29000, async () => {
  console.log("APP is running");
});
app.get("/userNames", async (req, res) => {
  try {
    const users = await User.find({}, { name: 1, _id: 0 });

    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
