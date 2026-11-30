import express from "express";

const application = express();

application.use(express.static('./'));


application.listen(3000);