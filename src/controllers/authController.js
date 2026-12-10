export function createAuthController(authService) {
    return {
        async register(req, res, next) {
            try {
                const user = await authService.register(req.body);
                res.status(201).json({ user });
            } catch (error) {
                next(error);
            }
        },

        async login(req, res, next) {
            try {
                const user = await authService.login(req.body);
                res.json({ user });
            } catch (error) {
                next(error);
            }
        }
    };
}
