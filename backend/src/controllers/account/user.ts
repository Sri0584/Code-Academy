import { Request, Response } from "express";
import { userService } from "../../services/account/user.js";
import { sendError, sendSuccess } from "../../utils/response.js";
import { catchErrors } from "../../decorators/catchErrors.js";

export class UserController {
	@catchErrors()
	async getUserProfile(req: Request, res: Response) {
		if (!req.query || !req.query.id) {
			sendError(res, "User not authenticated", 401);
			return;
		}

		const userId = +req.query.id;
		const user = await userService.getUserProfile(userId);

		if (!user) {
			sendError(res, "User not found", 404);
			return;
		}

		sendSuccess(res, user);
	}

	@catchErrors()
	async updateUserProfile(req: Request, res: Response) {
		const updatedUser = await userService.updateUserProfile({
			id: req.body.id,
			name: req.body.name,
			imageUrl: req.body.imageUrl,
		});

		if (!updatedUser) {
			sendError(res, "User not found", 404);
			return;
		}

		sendSuccess(res, updatedUser);
	}
}
