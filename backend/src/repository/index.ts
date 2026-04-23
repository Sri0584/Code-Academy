import { AppDataSource } from "../config/dataSource.js";
import { RefreshToken } from "../entity/account/refreshToken.js";
import { User } from "../entity/account/user.js";

export const UserRepository = AppDataSource.getRepository(User);
export const RefreshTokenRepository = AppDataSource.getRepository(RefreshToken);
