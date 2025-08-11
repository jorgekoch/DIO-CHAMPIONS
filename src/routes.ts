import {Router} from "express";
import { deletePlayer, getPlayer, getPlayerById, postPlayer } from "./controllers/players-controllers";

const router = Router();

router.get("/players", getPlayer);
router.get("/players/:id", getPlayerById);

router.post("/players", postPlayer);

router.patch("player/:id", updatePlayer);

router.delete("/players/:id", deletePlayer)
export default router;