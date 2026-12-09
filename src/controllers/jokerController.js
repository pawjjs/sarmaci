export function createJokerController(jokerService) {
    return {
        getAll(req, res, next) {
            try {
                const jokers = jokerService.getAll();
                res.json({ jokers });
            } catch (error) {
                next(error);
            }
        },

        getById(req, res, next) {
            try {
                const id = Number(req.params.id);

                if (!Number.isInteger(id) || id <= 0) {
                    return res.status(400).json({ error: 'Invalid joker ID' });
                }
                
                const joker = jokerService.getById(id);

                if (!joker) {
                    return res.status(404).json({ error: 'Joker not found' });
                }

                res.json({ joker });
            } catch (error) {
                next(error);
            }
        }
    };
}