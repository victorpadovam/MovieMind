/** Liga o UserService à UserView. */

import UserService from "../../service/UserService.js";
import RatingService from "../../service/RatingService.js";
import UserView from "../../view/UserView.js";
import Events, { EVENTS } from "../../events/events.js";

async function showStats(userId) {
    const stats = await RatingService.getUserStats(userId);
    UserView.renderStats(stats);
}

async function selectUser(id) {
    const user = await UserService.select(id);
    if (!user) return;

    UserView.renderProfile(user);
    await showStats(user.id);
    Events.emit(EVENTS.USER_SELECTED, { user });
}

const UserController = {
    async init() {
        try {
            const users = await UserService.getAll();
            const user = await UserService.getCurrent();

            UserView.renderSelector(users, selectUser);
            UserView.renderProfile(user);

            document.querySelector("#profileButton").addEventListener("click", () =>
                document.querySelector("#perfil").scrollIntoView({ behavior: "smooth" }));

            const ratings = await RatingService.getAll();
            UserView.renderRatingCount(ratings.length);
            await showStats(user.id);

            Events.emit(EVENTS.USER_LOADED, { user });
        } catch (error) {
            console.error(error);
            UserView.showError();
            Events.emit(EVENTS.APP_ERROR, { error });
        }
    }
};

export default UserController;