import { PlayerModel } from "../Models/player-model";
import { deleteOnePlayer, findAllPlayers, findAndModifyPlayer, findPlayerById, insertPlayer } from "../repositories/players-repository";
import { badRequest, created, noContent, ok } from "../utils/http-helper";

export const getPlayerService = async () => {
    const data = await findAllPlayers();
    let response = null;

    if(data){
        response = await ok(data);
    } else {
        response = await noContent();
    }
    return response;
};

export const getPlayerByIdService = async (id:number) => {
    const data = findPlayerById(id);
    let response = null;

    if(data){
        response = ok(data);
    } else {
        response = noContent();
    }
    return response;
}

export const createPlayerService = async (player: PlayerModel) => {
    let response = null;
    if (Object.keys(player).length !== 0) {
        await insertPlayer(player);
        response = created;
    } else {
        response = badRequest();
    }

    return response;
}

export const deletePlayerService = async (id: number) => {
    let response = null;
    await deleteOnePlayer(id);
    response = await ok({message: "deleted"});
    return response;
}

export const updatePlayerService = async (
    id: number,
    player: PlayerModel
    ) => {
    const data = await findAndModifyPlayer(id, player);
    let response = null;
    if(Object.keys(data).length === 0){
        response = await badRequest();
    } else {
        response = await ok(data);
    }
    
    return response;
}
