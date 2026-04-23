import { User } from "../../entity/account/user.js";
import { UserRepository } from "../../repository/index.js";
import { BaseService } from "../../services/common/base.js";

export class UserService extends BaseService<User> {
	constructor() {
		super(UserRepository);
	}

	async getUserProfile(id: number) {
		const user = await this.getById(id);
		if (!user) return null;
		return {
			...user,
		};
	}

	async updateUserProfile(payload: {
		id: number;
		name: string;
		imageUrl: string;
	}): Promise<User | null> {
		return await this.update(payload.id, {
			name: payload.name,
			imageUrl: payload.imageUrl,
		});
	}
}

export const userService = new UserService();
