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
                const result = await authService.login(req.body);
                res.json(result);
            } catch (error) {
                next(error);
            }
        },

        me(req, res, next) {
            try {
                const user = authService.getCurrentUser(req.user.id);
                res.json({ user });
            } catch (error) {
                next(error);
            }
        }
    };
}
