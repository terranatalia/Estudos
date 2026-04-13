import {Router} from "express";
import AlunoController = require("../controllers/AlunoController")

const router = Router();

router.post("/create", AlunoController.create);
router.put("/update/:id", AlunoController.update);
router.get("/getAll", AlunoController.getAll);
router.get("/getById/:id", AlunoController.getById);
router.delete("/delete/:id", AlunoController.delete);

export default router;