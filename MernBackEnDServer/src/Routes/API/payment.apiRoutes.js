const express = require("express");
const {
  success,
  Cancle,
  failed,
} = require("../../Controller/payment.controller");
const _ = express.Router();
_.post("/success", success);
_.post("/fail", failed);
_.post("/cancel", Cancle);


module.exports = _;

