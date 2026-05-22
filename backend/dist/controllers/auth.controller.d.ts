import type { Request, Response } from "express";
export declare function me(req: Request, res: Response): Promise<void>;
export declare function postLogin(req: Request, res: Response): Promise<void>;
export declare function postRegister(req: Request, res: Response): Promise<void>;
export declare function postRefresh(req: Request, res: Response): Promise<void>;
export declare function postLogout(req: Request, res: Response): Promise<void>;
export declare function postForgotPassword(req: Request, res: Response): Promise<void>;
export declare function postResetPassword(req: Request, res: Response): Promise<void>;
export declare function oauthGoogle(_req: Request, res: Response): void;
export declare function oauthGithub(_req: Request, res: Response): void;
//# sourceMappingURL=auth.controller.d.ts.map